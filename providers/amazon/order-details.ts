import { createHash } from "node:crypto";
import {
  CaptchaError,
  ignoredStatus,
  mapStatus,
  ProviderError,
  RateLimitedError,
  SignInRejectedError,
  type ProviderLogger,
  type Rules,
} from "../../provider/api.js";
import type { PageReader } from "./account.js";
import { AMAZON_ID } from "./build.js";
import { daysSince, placedDay, today } from "./dates.js";
import { ORDER_ID_RE, returnWindow, shipmentKey, type OrderTile } from "./pages.js";
import { isoDay, returnDay } from "./returns.js";
import type { AmazonSession, RememberedOrder } from "./session.js";
import type { Storefront } from "./storefronts.js";
import { cleanText, maskDigits } from "./text.js";

/**
 * The order-details page, read for what the mobile orders list leaves out: each item's return
 * window and the order's total. The list Amazon serves the provider's mobile User-Agent names
 * neither, and links no details page, so the page is asked for by its order number.
 *
 * Cost: at most `MAX_DETAILS_LOADS` pages per polling run, through the same reader and host limit
 * as every other page (one request every five seconds), so a run takes at most 50 s longer. Each
 * order is read once and remembered in the session store; it is read again only when one of its
 * items moves to another status while its window may still be open. In a steady state that is a
 * page or two a day: new orders, and orders whose items were delivered since.
 */

/** Order-details pages one polling run reads at most. */
export const MAX_DETAILS_LOADS = 10;
/** Orders placed longer ago than this are not read: their windows are known or have closed. */
const DETAILS_DAYS = 45;
/** Items on their way or delivered: the ones a return window is for, or will be soon. */
const MOVING = new Set(["in_transit", "out_for_delivery", "at_pickup_point", "delivered"]);

/** What an order-details page says about the order. */
export interface OrderDetails {
  readonly orderId: string | null;
  /** Each item's return text as shown ("Eligible until 15 January 2027"). */
  readonly returnWindows: readonly string[];
  /** Eligibility texts that name no window the provider reads. */
  readonly unreadReturns: readonly string[];
  /** "€8.10", "8,10 €", as shown. */
  readonly totalText: string | null;
}

/** Blocks of the page: `<div data-oui-component="itemReturnEligibility" …>`. */
const COMPONENT_RE = /<div\b[^>]*\bdata-oui-component="([A-Za-z]+)"[^>]*>/g;
/**
 * One row of the charge summary: "Grand Total:" and "€8.10". The class itself, not its
 * `od-line-item-row-label` and `-content` columns.
 */
const CHARGE_ROW_RE = /<div\b[^>]*\bclass="(?:[^"]*\s)?od-line-item-row(?:\s[^"]*)?"/g;
const LABELLED_RE = /^(.+?):\s*(\S.*)$/s;
/** The order's total among the charge rows; "Grand Total" also where "Total" is a part sum. */
const GRAND_TOTAL_RE = /^(?:grand total|order total|gesamtsumme|gesamtbetrag|endbetrag)$/i;
/** A details-page path under a language prefix (`/-/en`), as the orders list links its lines. */
const LANGUAGE_PREFIX_RE = /^\/-\/[a-z]{2}(?=\/)/;

/** The page's components by name, each up to where the next one starts, in page order. */
function components(page: string): { name: string; html: string }[] {
  const starts = [...page.matchAll(COMPONENT_RE)];
  return starts.map((match, index) => ({
    name: match[1] ?? "",
    html: page.slice(match.index, starts[index + 1]?.index ?? page.length),
  }));
}

const textOf = (html: string): string => cleanText(html.replace(/<[^>]*>/g, " "));

function grandTotal(summary: string): string | null {
  const rows = [...summary.matchAll(CHARGE_ROW_RE)].map((match) => match.index);
  for (const [index, start] of rows.entries()) {
    const row = LABELLED_RE.exec(textOf(summary.slice(start, rows[index + 1] ?? summary.length)));
    if (row !== null && GRAND_TOTAL_RE.test((row[1] ?? "").trim())) return row[2] ?? null;
  }
  return null;
}

/**
 * Reads a mobile order-details page (`data-oui-component` blocks). Null when the page has none of
 * the blocks that name the order or its charges: a page of another shape.
 */
export function parseOrderDetails(page: string): OrderDetails | null {
  const blocks = components(page);
  const named = (name: string): string | undefined =>
    blocks.find((block) => block.name === name)?.html;
  const idBlock = named("orderId");
  const summary = named("chargeSummary");
  if (idBlock === undefined && summary === undefined) return null;
  const returnWindows: string[] = [];
  const unreadReturns: string[] = [];
  for (const block of blocks.filter((entry) => entry.name === "itemReturnEligibility")) {
    const text = textOf(block.html);
    const window = returnWindow(block.html);
    if (window !== null) returnWindows.push(window);
    else if (text !== "") unreadReturns.push(text);
  }
  return {
    orderId: idBlock === undefined ? null : (ORDER_ID_RE.exec(textOf(idBlock))?.[0] ?? null),
    returnWindows,
    unreadReturns,
    totalText: summary === undefined ? null : grandTotal(summary),
  };
}

/** The details page of an order, under the language prefix its order lines use. */
function detailsPath(lead: OrderTile): string {
  const prefix = LANGUAGE_PREFIX_RE.exec(lead.path)?.[0] ?? "";
  const query = new URLSearchParams({ orderID: lead.orderId });
  return `${prefix}/your-orders/order-details?${query.toString()}`;
}

/** Where each item of an order stands, so a read can be repeated once one of them moves on. */
function signature(rules: Rules, lines: readonly OrderTile[]): string {
  const states = lines
    .map((line) => {
      const text = { text: line.statusText };
      const state =
        ignoredStatus(rules, AMAZON_ID, text) ?? mapStatus(rules, AMAZON_ID, text)?.status;
      return `${shipmentKey(line)}:${state ?? "unknown"}`;
    })
    .sort();
  return createHash("sha256").update(states.join("\n")).digest("hex").slice(0, 16);
}

export interface DetailsInput {
  readonly rules: Rules;
  readonly storefront: Storefront;
  readonly session: AmazonSession;
  readonly reader: PageReader;
  /** Every order line listed this run. */
  readonly tiles: readonly OrderTile[];
  readonly now: Date;
  readonly report: (kind: string, key: string) => void;
  readonly logger: ProviderLogger;
}

function byOrder(tiles: readonly OrderTile[]): Map<string, OrderTile[]> {
  const orders = new Map<string, OrderTile[]>();
  for (const tile of tiles) orders.set(tile.orderId, [...(orders.get(tile.orderId) ?? []), tile]);
  return orders;
}

/** Whether an order's details are worth a page: recent, moving, its window not known closed. */
function worthReading(input: DetailsInput, orderId: string, lines: readonly OrderTile[]): boolean {
  const { rules, storefront, now } = input;
  const placed = placedDay(lines[0]?.placedText ?? null);
  if (placed === null || daysSince(placed, now, storefront.timeZone) > DETAILS_DAYS) return false;
  const moving = lines.some((line) => {
    const status = mapStatus(rules, AMAZON_ID, { text: line.statusText })?.status;
    return status !== undefined && MOVING.has(status);
  });
  if (!moving) return false;
  const known = input.session.orders[orderId];
  if (known === undefined) return true;
  const closed =
    known.returnUntil !== null && known.returnUntil < isoDay(today(now, storefront.timeZone));
  return !closed && known.signature !== signature(rules, lines);
}

/** The orders to read this run: oldest placed first (their windows close first), capped. */
function pickOrders(input: DetailsInput, orders: Map<string, OrderTile[]>): string[] {
  const placed = (lines: readonly OrderTile[] | undefined): number => {
    const day = placedDay(lines?.[0]?.placedText ?? null);
    return day === null ? 0 : Date.UTC(day.year, day.month - 1, day.day);
  };
  return [...orders.entries()]
    .filter(([orderId, lines]) => worthReading(input, orderId, lines))
    .map(([orderId]) => orderId)
    .sort((a, b) => placed(orders.get(a)) - placed(orders.get(b)))
    .slice(0, MAX_DETAILS_LOADS);
}

/** The earliest window among the page's items (owner's decision 2026-12-08), `YYYY-MM-DD`. */
function earliestDay(input: DetailsInput, windows: readonly string[]): string | null {
  const days = windows
    .map((text) => returnDay(input.rules, text, input.now, input.storefront))
    .filter((day) => day !== null);
  return days.length === 0 ? null : days.reduce((a, b) => (b < a ? b : a));
}

/** Reads one order's details page into what is remembered of it. */
async function readOrder(
  input: DetailsInput,
  lines: readonly OrderTile[],
  known: RememberedOrder | undefined,
): Promise<RememberedOrder> {
  const lead = lines[0];
  const page = lead === undefined ? null : await input.reader.page(detailsPath(lead));
  const details = page === null ? null : parseOrderDetails(page.body);
  let returnUntil: string | null = null;
  let totalText: string | null = null;
  if (page === null) {
    input.report("page", "order_details_missing");
  } else if (details === null) {
    input.report("page", "order_details_unknown");
  } else if (details.orderId !== null && details.orderId !== lead?.orderId) {
    input.report("page", "order_details_other_order");
  } else {
    returnUntil = earliestDay(input, details.returnWindows);
    totalText = details.totalText;
    if (totalText === null) input.report("page", "order_details_without_total");
    for (const text of details.unreadReturns) input.report("return_text", maskDigits(text));
  }
  return {
    readAt: input.now.toISOString(),
    signature: signature(input.rules, lines),
    // A read that finds less keeps what an earlier one found.
    returnUntil: returnUntil ?? known?.returnUntil ?? null,
    totalText: totalText ?? known?.totalText ?? null,
  };
}

/** What a failed details page is reported as: a block or refusal by name, anything else alike. */
function failureKey(error: ProviderError): string {
  if (error instanceof CaptchaError) return "order_details_captcha";
  if (error instanceof RateLimitedError) return "order_details_rate_limited";
  return "order_details_failed";
}

/** What is known of the listed orders, and whether a captcha ended the reads. */
export interface DetailsRead {
  readonly orders: ReadonlyMap<string, RememberedOrder>;
  /** A details page showed a captcha: the run keeps its results, then the connection pauses. */
  readonly captcha: boolean;
}

/**
 * Reads the details pages of the listed orders that need one (see the cost above) and returns
 * what is known of every listed order, read now or earlier. Orders no longer listed are forgotten.
 *
 * A details page that fails does not lose the run: the tracking pages read before it are worth
 * more. The failure is reported, the order is not remembered as read, so a later run tries it
 * again within the same cap, and no further details page is read this run. Every error the reader
 * throws for a details page concerns the account or the storefront, not that one order, so the
 * reads stop there. A captcha is handed back, so the run's results are stored and the connection
 * then pauses at once (owner's decision 2026-12-08); a refused sign-in fails the run, as on any
 * other page, so the connection asks for a new sign-in. Anything but a provider error (the job
 * being stopped, a bug) propagates.
 */
export async function readOrderDetails(input: DetailsInput): Promise<DetailsRead> {
  const orders = byOrder(input.tiles);
  const session = input.session;
  session.orders = Object.fromEntries(
    Object.entries(session.orders).filter(([orderId]) => orders.has(orderId)),
  );
  let captcha = false;
  for (const orderId of pickOrders(input, orders)) {
    const lines = orders.get(orderId) ?? [];
    try {
      session.orders[orderId] = await readOrder(input, lines, session.orders[orderId]);
    } catch (error) {
      if (!(error instanceof ProviderError) || error instanceof SignInRejectedError) throw error;
      input.report("page", failureKey(error));
      input.logger.warn({ error: error.name }, `Amazon order details stopped: ${error.message}`);
      captcha = error instanceof CaptchaError;
      break;
    }
  }
  return { orders: new Map(Object.entries(session.orders)), captcha };
}
