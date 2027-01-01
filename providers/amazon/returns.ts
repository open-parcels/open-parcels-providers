import {
  ignoredStatus,
  parseArrival,
  returnSnapshot,
  type ParcelSnapshot,
  type ReturnSnapshot,
  type ReturnStatus,
  type Rules,
} from "../../provider/api.js";
import { AMAZON_ID } from "./build.js";
import { pastDay, type Day } from "./dates.js";
import type { OrderTile } from "./pages.js";
import type { Storefront } from "./storefronts.js";

/** Where an order line that is no parcel stands as a return, by the status table's ignore list. */
const RETURN_EVENTS: Readonly<Record<string, ReturnStatus>> = {
  return_started: "requested",
  return_received: "received",
  refund_issued: "refunded",
  return_rejected: "rejected",
};

/** "Return window closed on …": a day in the past; "Eligible through …": one ahead. */
const CLOSED_RE = /\b(?:closed|endete|geschlossen|abgelaufen|expired)\b/i;

export function isoDay(day: Day): string {
  return `${String(day.year)}-${String(day.month).padStart(2, "0")}-${String(day.day).padStart(2, "0")}`;
}

/** The last day of the return window a text names ("Eligible until …"), `YYYY-MM-DD`. */
export function returnDay(
  rules: Rules,
  text: string,
  now: Date,
  storefront: Storefront,
): string | null {
  if (CLOSED_RE.test(text)) {
    const day = pastDay(rules, text, now, storefront.timeZone);
    return day === null ? null : isoDay(day);
  }
  // The window's start carries the storefront's offset, so its date part is the local day.
  return (
    parseArrival(rules, text, { now, timeZone: storefront.timeZone })?.from.slice(0, 10) ?? null
  );
}

/** The snapshots with their order's return window, where its order-details page named one. */
export function withReturnUntil(
  snapshots: readonly ParcelSnapshot[],
  days: ReadonlyMap<string, string>,
): ParcelSnapshot[] {
  return snapshots.map((parcel) => {
    const until = parcel.order === null ? undefined : days.get(parcel.order.orderNumber);
    return until === undefined || parcel.order === null
      ? parcel
      : { ...parcel, order: { ...parcel.order, returnUntil: until } };
  });
}

/** How far a step is along: of an order's returns the one furthest behind is still open. */
const PROGRESS: Partial<Record<ReturnStatus, number>> = { requested: 0, received: 1 };

interface OrderReturn {
  readonly status: ReturnStatus;
  readonly event: string;
  readonly titles: string[];
}

/**
 * Returns the orders page shows: lines whose status is a return or refund step ("Return
 * started", "Refund issued"). One report per order, about the lines furthest behind and naming
 * only them: a line already refunded is not part of the return another one just started. (One
 * report per step would let servers that match returns by order alone refund the open one.) A
 * refund alone may be for a cancelled line, so it only updates a return already known.
 */
export function tileReturns(rules: Rules, tiles: readonly OrderTile[]): ReturnSnapshot[] {
  const progress = (status: ReturnStatus): number => PROGRESS[status] ?? 2;
  const byOrder = new Map<string, OrderReturn>();
  for (const tile of tiles) {
    const event = ignoredStatus(rules, AMAZON_ID, { text: tile.statusText });
    const status = event === null ? undefined : RETURN_EVENTS[event];
    if (event === null || status === undefined) continue;
    const known = byOrder.get(tile.orderId);
    if (known === undefined || progress(status) < progress(known.status)) {
      byOrder.set(tile.orderId, { status, event, titles: [tile.title] });
    } else if (status === known.status) {
      known.titles.push(tile.title);
    }
  }
  return [...byOrder].map(([orderNumber, found]) =>
    returnSnapshot({
      order: { shop: AMAZON_ID, orderNumber },
      status: found.status,
      items: found.titles,
      mayCreate: found.event !== "refund_issued",
    }),
  );
}
