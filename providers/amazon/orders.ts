import {
  ignoredStatus,
  mapStatus,
  type OrderSnapshot,
  type ParcelStatus,
  type Rules,
} from "../../provider/api.js";
import { AMAZON_ID, isSkipped } from "./build.js";
import { daysSince, localIso, placedDay } from "./dates.js";
import type { OrderList } from "./order-list.js";
import type { OrderTile } from "./pages.js";
import { orderPageUrl, type Storefront } from "./storefronts.js";
import { maskDigits } from "./text.js";

/**
 * Order reports from the orders page: placed date, total, items and where the order stands, as
 * its order lines say. Both the polling run and "Import history" report them, so an order the
 * page lists as delivered or cancelled is stored that way even without a parcel to carry it.
 */

/** Currency marks as the order pages print them; longer marks before the `$` they contain. */
const CURRENCIES: readonly (readonly [RegExp, string])[] = [
  [/€|\bEUR\b/, "EUR"],
  [/£|\bGBP\b/, "GBP"],
  [/CDN\$|CA\$|\bCAD\b/, "CAD"],
  [/A\$|AU\$|\bAUD\b/, "AUD"],
  [/₹|\bINR\b|\bRs\.?/, "INR"],
  [/\$|\bUSD\b/, "USD"],
];

/**
 * "€23.45", "23,45 €", "EUR 1.234,56", "$1,234.56": the amount and its currency. A separator
 * followed by exactly two digits at the end is the decimal one; every other separator groups
 * thousands. Null for anything else.
 */
export function parseTotal(text: string | null): { amount: number; currency: string } | null {
  if (text === null) return null;
  const currency = CURRENCIES.find(([mark]) => mark.test(text))?.[1];
  const number = /\d[\d.,\s]*/.exec(text)?.[0].replace(/\s+/g, "");
  if (currency === undefined || number === undefined) return null;
  const decimal = /[.,](\d{2})$/.exec(number);
  const whole = (decimal === null ? number : number.slice(0, decimal.index)).replace(/[.,]/g, "");
  const amount = Number(`${whole}.${decimal?.[1] ?? "00"}`);
  return whole === "" || !Number.isFinite(amount) ? null : { amount, currency };
}

/**
 * An order placed longer ago than this whose lines name nothing still open is taken as delivered.
 * Amazon's list keeps naming what is still open (not yet dispatched, a delivery problem, a
 * cancellation, a return) but leaves many old lines at "Dispatched" for good (shipments without
 * delivery scans) or shows a text that is no status at all. 90 days is past every delivery
 * estimate Amazon gives, and past the age the history import still reads tracking pages for.
 */
const PRESUMED_DELIVERED_DAYS = 90;
/** Line statuses that say the order is not finished, however old it is. */
const STILL_OPEN: ReadonlySet<ParcelStatus> = new Set(["registered", "problem", "returning"]);

export interface OrderInput {
  readonly rules: Rules;
  readonly storefront: Storefront;
  readonly now: Date;
  readonly report: (kind: string, key: string) => void;
}

/**
 * Where the order stands as its lines say: delivered when every line still a parcel says so,
 * shipped when one is on its way, cancelled when every line is, unknown otherwise. An order placed
 * over {@link PRESUMED_DELIVERED_DAYS} days ago is delivered unless a line says it is still open.
 */
function orderStatus(
  input: OrderInput,
  tiles: readonly OrderTile[],
  old: boolean,
): OrderSnapshot["status"] {
  const { rules } = input;
  const parcels = tiles.filter((tile) => !isSkipped(rules, tile.statusText));
  if (parcels.length === 0) {
    const cancelled = tiles.some(
      (tile) => ignoredStatus(rules, AMAZON_ID, { text: tile.statusText }) === "order_cancelled",
    );
    return cancelled ? "cancelled" : null;
  }
  const statuses = parcels.map((tile) => {
    const status = mapStatus(rules, AMAZON_ID, { text: tile.statusText })?.status ?? null;
    if (status === null) input.report("order_status", maskDigits(tile.statusText) || "(none)");
    return status;
  });
  if (statuses.every((status) => status === "delivered")) return "delivered";
  if (old && !statuses.some((status) => status !== null && STILL_OPEN.has(status))) {
    return "delivered";
  }
  return statuses.some((status) => status !== null && status !== "registered") ? "shipped" : null;
}

/** One order report per order on the page. */
export function orderReports(input: OrderInput, list: OrderList): OrderSnapshot[] {
  const { storefront, now } = input;
  return list.orders.map((order) => {
    const lines = list.tiles.filter((tile) => tile.orderId === order.orderId);
    const day = placedDay(order.placedText);
    const old = day !== null && daysSince(day, now, storefront.timeZone) > PRESUMED_DELIVERED_DAYS;
    return {
      order: {
        shop: AMAZON_ID,
        orderNumber: order.orderId,
        url: orderPageUrl(storefront, order.orderId),
      },
      status: orderStatus(input, lines, old),
      at: day === null ? null : localIso(day, 0, 0, storefront.timeZone),
      items: lines.map((line) => line.title).filter((title) => title !== ""),
      total: parseTotal(order.totalText),
      payment: false,
    };
  });
}
