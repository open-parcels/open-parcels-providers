import { encryptedBlocks, parseOrderTiles, type OrderTile } from "./pages.js";

/**
 * Reads the orders list as Amazon serves it to the provider's mobile User-Agent: one line per
 * item, its link label naming title, placed date and status. The list names no total and no
 * order-details link; the total comes from the order's details page.
 */

/** What the orders list says about a whole order. */
export interface OrderHeader {
  readonly orderId: string;
  /** "18 November 2026", "18. November 2026" or "November 18, 2026", as shown. */
  readonly placedText: string | null;
  /** "€23.45", "23,45 €", as shown on the order's details page; the list names none. */
  readonly totalText: string | null;
}

/** The orders on one orders page: their headers and their order lines. */
export interface OrderList {
  readonly tiles: OrderTile[];
  readonly orders: OrderHeader[];
  /** Blocks the page sent encrypted: orders that are missing or read only in part. */
  readonly encrypted: number;
}

/** "Purchased at Whole Foods Market": bought in a shop, so nothing is ever delivered (#30). */
const IN_STORE_RE = /^purchased at\b/i;

/**
 * The list without purchases in a shop. Paging counts them, so they are left out only where the
 * orders are stored.
 */
export function deliveredOrders(list: OrderList): OrderList {
  const inStore = new Set(
    list.tiles.filter((tile) => IN_STORE_RE.test(tile.statusText)).map((tile) => tile.orderId),
  );
  return {
    ...list,
    tiles: list.tiles.filter((tile) => !inStore.has(tile.orderId)),
    orders: list.orders.filter((order) => !inStore.has(order.orderId)),
  };
}

/** The order lines of an orders page, and one header per order, in page order. */
export function parseOrderList(page: string, isStatus: (text: string) => boolean): OrderList {
  const tiles = parseOrderTiles(page, isStatus);
  const orders = new Map<string, OrderHeader>();
  for (const tile of tiles) {
    if (!orders.has(tile.orderId)) {
      orders.set(tile.orderId, {
        orderId: tile.orderId,
        placedText: tile.placedText,
        totalText: null,
      });
    }
  }
  return { tiles, orders: [...orders.values()], encrypted: encryptedBlocks(page) };
}
