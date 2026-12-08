import { createHash } from "node:crypto";
import { own } from "../../provider/api.js";
import { cleanText, unescapeHtml } from "./text.js";

/**
 * Pure readers over the signed-in order pages. Wherever a page embeds JSON state, that is
 * preferred over visible text; the text is only read for what the state does not carry.
 */

/** One order line on the orders page. */
export interface OrderTile {
  readonly orderId: string;
  readonly lineItemId: string;
  readonly shipmentId: string;
  readonly packageId: string;
  /** Link of the line, relative to the storefront. */
  readonly path: string;
  readonly title: string;
  readonly statusText: string;
  readonly note: string | null;
  readonly placedText: string | null;
  readonly position: number;
  /** The line's product thumbnail, the larger one when offered. */
  readonly imageUrl: string | null;
  /** "Return window closed on 3 November", "Eligible until 15 January 2027", when shown. */
  readonly returnWindowText: string | null;
}

/** The shipment a line belongs to; a line not yet shipped is keyed by its line id. */
export function shipmentKey(tile: OrderTile): string {
  const shipment =
    tile.shipmentId === ""
      ? `${tile.orderId}-${tile.lineItemId || String(tile.position)}`
      : tile.shipmentId;
  return tile.packageId === "1" ? shipment : `${shipment}-${tile.packageId}`;
}

interface TrackEvent {
  readonly dateText: string;
  readonly timeText: string;
  readonly message: string;
  readonly location: string | null;
}

/** What a shipment-tracking page carries. */
export interface TrackPage {
  readonly trackingId: string | null;
  readonly carrierCode: string | null;
  readonly carrierHeader: string | null;
  readonly timeZone: string | null;
  readonly shortStatus: string | null;
  readonly milestone: string | null;
  readonly promiseMessage: string | null;
  /** Milliseconds from the read until the predicted window ends, when the page says. */
  readonly windowEndsInMs: number | null;
  readonly events: readonly TrackEvent[];
  /** Anti-forgery token the courier-map calls need. Kept in memory only. */
  readonly csrfToken: string | null;
  /** The page loads Amazon's courier map. */
  readonly mapShown: boolean;
  /** The map's callout, e.g. "4 stops away", in the account's language. */
  readonly callout: string | null;
  /** The proof-of-delivery photo once delivered: a presigned link that expires after 3 days. */
  readonly deliveryPhotoUrl: string | null;
}

const TILE_RE = /<a class="item-card__link" href="([^"]*)" aria-label="([^"]*)"/g;
/**
 * The product thumbnail beside an order line. The page also shows recommendations, so only the
 * image in the line's own product-image block is taken as this item's.
 */
const TILE_IMAGE_RE = /class="product-image[^"]*">\s*(<img\b[^>]*>)/;
const IMAGE_SRC_RE = /\b(data-a-hires|src)="(https:\/\/[^"]+)"/g;
/** The return window an order line names, read from its stretch of page as text. */
const RETURN_WINDOW_RE =
  /\b(?:Return window (?:closed|closes|ends) on|Eligible (?:for return )?(?:through|until)|Rückgabe(?:zeitraum|fenster|-Zeitfenster)? (?:endete am|endet am|geschlossen am|möglich bis|bis zum|bis)|(?:Rücksendung )?möglich bis)\s+[^<>|]{3,30}/i;
/** Characters after the last line searched for its image; a real line is about half this. */
const TILE_SPAN = 4000;
/** The placed date may carry a comma before its year, as US-style dates do ("November 10, 2026"). */
const PLACED_RE =
  /,\s*(?:Order placed|Bestellt am|Bestellung aufgegeben(?: am)?)\s+([^,]+(?:,\s*\d{4})?)(?:,\s*(.*))?$/s;
export const ORDER_ID_RE = /\d{3}-\d{7}-\d{7}/;
export const TRACK_LINK_RE = /href="([^"]*\/(?:ship-track|progress-tracker\/package\/?)\?[^"]*)"/;
const TRACK_PAGE_PATH_RE =
  /\/(?:progress-tracker\/package|gp\/your-account\/ship-track)(?:\/ref=[^/]*)?\/?$/;
const CARRIER_RE =
  /(?:Delivery By|Delivered by|Shipped with|Versendet mit|Versand durch|Zustellung durch|Lieferung durch)\s+([A-Za-z0-9_]+)/i;
/** The block that names the courier and the tracking id on the package page. */
const CARRIER_INFO_RE = /id="carrierRelatedInfo-container"[^>]*>(.*?)<\/div>/s;
const CARRIER_HEADER_RE =
  /(?:pt-delivery-card-wrapper"><div><h3|tracking-event-carrier-header">\s*<h2)[^>]*>\s*([^<]*?)\s*<\/h[23]>/;
const TRACKING_ID_RE = /(?:Tracking[\s-]?ID|Sendungsnummer|Trackingnummer)\s*:\s*([A-Za-z0-9-]+)/i;
const STATE_RE = /<script[^>]*page-state[^>]*>\s*(\{.*?\})\s*<\/script>/s;
const EVENT_PART_RE =
  /<span class="tracking-event-(date|time|message|description|location)\b[^"]*"[^>]*>([^<]*)<\/span>/g;
const PASSWORD_FIELD_RE = /<input[^>]+type="password"/i;
const CAPTCHA_RE = /\/errors\/validateCaptcha|id="captchacharacters"/i;
const CSRF_INPUT_RE = /<input[^>]*name="csrfToken"[^>]*value="([^"]+)"/;
/** The courier map's token: `window.csrfToken = '…'` (other csrfToken keys on the page, such as
 * `"aapi":{"csrfToken":…}`, belong to other calls and are refused by the map). */
const CSRF_WINDOW_RE = /window\.csrfToken\s*=\s*["']([^"']{8,})["']/;
const CSRF_SCRIPT_RE = /csrfToken\s*[=:]\s*["']([^"']{8,})["']/;
const MAP_RE = /map-tracking|package-location/;
/** The delivery card's photo thumbnail (seen 2026-12-02 on amazon.de). */
const POD_IMG_RE = /<img\b[^>]*\bphoto-on-delivery-img[^>]*>/g;
/** Every https address in a tag's attributes (`src`, `data-src`, …); lazy images keep the real one
 * outside `src`. */
const URL_ATTR_RE = /\b[\w-]+="(https:\/\/[^"]+)"/g;
/** The presigned photo itself, wherever the page puts it (seen 2026-12-07: an S3 `imageId-…`). */
const POD_URL_RE = /https:\/\/[^"'\s<>]*\/imageId-[^"'\s<>]+/;
/** Lazy-load stand-ins such as `x-locale/common/grey-pixel.gif`: never a photo. */
const PLACEHOLDER_RE =
  /\/x-locale\/common\/|(?:grey|gray|transparent|blank)[-_]?pixel|spacer\.gif/i;
/** The page names the courier plainly, not by its code. */
const CARRIER_ALIASES: Readonly<Record<string, string>> = { DHL: "DHL_CONNECT" };

export function queryOf(path: string): Map<string, string> {
  const query = new Map<string, string>();
  try {
    for (const [key, value] of new URL(path, "https://www.example.invalid/").searchParams) {
      query.set(key.toLowerCase(), value);
    }
  } catch {
    // A malformed link has no parameters to read; the caller skips the line.
  }
  return query;
}

/** Splits an aria-label "<title>, Order placed <date>, <status>[, <note>]". */
function splitLabel(
  label: string,
  isStatus: (text: string) => boolean,
): { title: string; statusText: string; note: string | null; placedText: string | null } {
  const placed = PLACED_RE.exec(label);
  if (placed !== null) {
    const tail = placed[2] ?? "";
    const [statusText = "", ...note] = tail.split(", ");
    return {
      title: label.slice(0, placed.index),
      statusText,
      note: note.length === 0 ? null : note.join(", "),
      placedText: placed[1] ?? null,
    };
  }
  // No "order placed" part: the status is the first segment after the title that reads as one.
  const segments = label.split(", ");
  for (let index = 1; index < segments.length; index += 1) {
    if (isStatus(segments[index] ?? "")) {
      const rest = segments.slice(index + 1);
      return {
        title: segments.slice(0, index).join(", "),
        statusText: segments[index] ?? "",
        note: rest.length === 0 ? null : rest.join(", "),
        placedText: null,
      };
    }
  }
  return { title: label, statusText: "", note: null, placedText: null };
}

/** The product thumbnail in one order line's stretch of page, the larger one if offered. */
export function tileImage(fragment: string): string | null {
  const tag = TILE_IMAGE_RE.exec(fragment)?.[1];
  if (tag === undefined) {
    return null;
  }
  const sources = new Map<string, string>();
  for (const match of tag.matchAll(IMAGE_SRC_RE)) {
    sources.set(match[1] ?? "", match[2] ?? "");
  }
  const url = sources.get("data-a-hires") ?? sources.get("src");
  return url === undefined || url === "" ? null : unescapeHtml(url);
}

export function returnWindow(fragment: string): string | null {
  const text = cleanText(unescapeHtml(fragment.replace(/<[^>]*>/g, " ")));
  return RETURN_WINDOW_RE.exec(text)?.[0] ?? null;
}

/**
 * The key of a line not yet shipped that carries no line id: its order and its item. Neither its
 * place on the page nor its place in the order holds: a newer order above it moves the first, and
 * Amazon reorders an order's lines between reads. A second line with the same title gets `-2`.
 */
function unshippedKey(orderId: string, title: string, seen: Map<string, number>): string {
  const item = createHash("sha256")
    .update(title.toLowerCase().replace(/\s+/g, " "))
    .digest("hex")
    .slice(0, 8);
  const base = `${orderId}-${item}`;
  const count = (seen.get(base) ?? 0) + 1;
  seen.set(base, count);
  return count === 1 ? base : `${base}-${String(count)}`;
}

/** Every order line on an orders page, in page order. */
export function parseOrderTiles(page: string, isStatus: (text: string) => boolean): OrderTile[] {
  const tiles: OrderTile[] = [];
  let position = 0;
  /** How many lines of each order with the same title this page showed so far. */
  const linesSeen = new Map<string, number>();
  const matches = [...page.matchAll(TILE_RE)];
  for (const [index, match] of matches.entries()) {
    // A line's image sits after its link and before the next line; the last line gets a line's
    // worth of page, never the rest of it.
    const start = match.index;
    const end = matches[index + 1]?.index ?? start + match[0].length + TILE_SPAN;
    const fragment = page.slice(start, end);
    const path = unescapeHtml(match[1] ?? "");
    const label = cleanText(match[2] ?? "");
    const query = queryOf(path);
    const orderId = query.get("orderid") ?? ORDER_ID_RE.exec(path)?.[0] ?? "";
    if (orderId === "") {
      continue;
    }
    const parts = splitLabel(label, isStatus);
    const title = parts.title.trim();
    const lineItemId = query.get("lineitemid") ?? "";
    const shipmentId =
      query.get("shipmentid") ?? (lineItemId === "" ? unshippedKey(orderId, title, linesSeen) : "");
    tiles.push({
      orderId,
      lineItemId,
      shipmentId,
      packageId: query.get("packageid") ?? "1",
      path,
      title,
      statusText: parts.statusText.trim(),
      note: parts.note,
      placedText: parts.placedText,
      position,
      imageUrl: tileImage(fragment),
      returnWindowText: returnWindow(fragment),
    });
    position += 1;
  }
  return tiles;
}

/**
 * The pagination's "next" item while it still links somewhere: `<li class="a-last"><a href=…>`.
 * On the last page the item is `a-last a-disabled` without a link.
 */
const NEXT_LINK_RE = /<li\s+class="a-last"\s*>\s*<a\b[^>]*\bhref="([^"]+)"/i;
/** The time filter itself: `<select id="time-filter" name="timeFilter">`, not the search box's. */
const TIME_FILTER_RE = /<select\b[^>]*\bname="timeFilter"[^>]*>([\s\S]*?)<\/select>/gi;
/** A year among the time filter's options, by value: `<option value="year-2023">`. */
const YEAR_OPTION_RE = /<option\b[^>]*\bvalue="year-(\d{4})"/g;
/** A link to one year of the orders page: `?timeFilter=year-2023`. */
const YEAR_LINK_RE = /href="[^"]*[?&](?:amp;)?timeFilter=year-(\d{4})\b/g;
/** The orders page, also under a language prefix such as `/-/en`. */
const ORDERS_PAGE_PATH_RE = /^(?:\/-\/[a-z]{2})?\/your-orders\/orders$/;
/** Every orders-list page: the orders page and the older order-history path. */
const ORDERS_LIST_PATH_RE =
  /^(?:\/-\/[a-z]{2})?\/(?:your-orders\/orders|gp\/css\/order-history)\/?$/;
/**
 * An order card the storefront sent encrypted, for a script in the page to decrypt ("client-side
 * decryption", seen 2026-12-08 on amazon.de). Its order, items and return windows are not readable.
 */
const ENCRYPTED_CARD_RE = /<div\b[^>]*\bclass="[^"]*\bcsd-encrypted-sensitive\b/g;

/**
 * The orders-list address with client-side decryption turned off (`disableCsd=no-js`, where the
 * page's own `<noscript>` sends a browser without scripts): the cards then come as plain HTML.
 * Any other address is returned as it is.
 */
export function plainOrdersUrl(url: URL): URL {
  if (!ORDERS_LIST_PATH_RE.test(url.pathname)) return url;
  const plain = new URL(url);
  plain.searchParams.set("disableCsd", "no-js");
  return plain;
}

/** How many order cards on an orders page are still encrypted. */
export function encryptedCards(page: string): number {
  return [...page.matchAll(ENCRYPTED_CARD_RE)].length;
}

const unescapeHref = (href: string): string => href.replaceAll("&amp;", "&");

/**
 * The path and query of the listing's next page as its "next" link names them (the desktop page
 * pages with `page=<n>`, 0-based, under a language prefix), or null on its last page. A link that
 * leaves the orders page counts as none.
 */
export function nextOrdersPage(page: string): string | null {
  const href = NEXT_LINK_RE.exec(page)?.[1];
  if (href === undefined) return null;
  try {
    const url = new URL(unescapeHref(href), "https://www.example.invalid/");
    return ORDERS_PAGE_PATH_RE.test(url.pathname) ? `${url.pathname}${url.search}` : null;
  } catch {
    return null;
  }
}

/**
 * Whether the orders page says older orders follow on another page. Only the first pages are
 * read, so a parcel from an older order would be missing without being gone.
 */
export function hasMoreOrderPages(page: string): boolean {
  return nextOrdersPage(page) !== null;
}

/**
 * The years the orders page offers (the years the account has orders in), newest first: the
 * time filter's `year-YYYY` options, read by value since the labels are in the page's language,
 * and links to `timeFilter=year-YYYY`. Empty when the page has neither.
 */
export function parseOrderYears(page: string): number[] {
  const years = new Set<number>();
  for (const filter of page.matchAll(TIME_FILTER_RE)) {
    for (const match of (filter[1] ?? "").matchAll(YEAR_OPTION_RE)) {
      years.add(Number(match[1]));
    }
  }
  for (const match of page.matchAll(YEAR_LINK_RE)) {
    years.add(Number(match[1]));
  }
  return [...years].sort((a, b) => b - a);
}

export function looksSignedOut(page: string, finalUrl: string): boolean {
  return finalUrl.includes("/ap/signin") || PASSWORD_FIELD_RE.test(page);
}

export function looksLikeCaptcha(page: string, finalUrl: string): boolean {
  return finalUrl.includes("/errors/validateCaptcha") || CAPTCHA_RE.test(page);
}

/** Whether an order-line link already points at the tracking page itself. */
export function isTrackPagePath(path: string): boolean {
  try {
    return TRACK_PAGE_PATH_RE.test(new URL(path, "https://www.example.invalid/").pathname);
  } catch {
    return false;
  }
}

/** The tracking-page link on an order-line page, if it has one. */
export function parseTrackLink(page: string): string | null {
  const match = TRACK_LINK_RE.exec(page);
  return match?.[1] === undefined ? null : unescapeHtml(match[1]);
}

function pageState(page: string): Record<string, unknown> {
  const match = STATE_RE.exec(page);
  if (match?.[1] === undefined) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(match[1]);
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

const str = (value: unknown): string | null =>
  typeof value === "string" && value.trim() !== "" ? value : null;

function nested(state: Record<string, unknown>, key: string, inner: string): unknown {
  const value = state[key];
  return value !== null && typeof value === "object"
    ? (value as Record<string, unknown>)[inner]
    : undefined;
}

interface PendingEvent {
  dateText: string;
  timeText: string;
  message: string | null;
  location: string | null;
}

/**
 * Reads the timeline: date headers, then time, message (or description) and an optional
 * location per event. An event ends where the next time or date starts.
 */
function parseEvents(page: string): TrackEvent[] {
  const events: TrackEvent[] = [];
  let dateText = "";
  let pending: PendingEvent | null = null;
  const flush = (): void => {
    const done: PendingEvent | null = pending;
    if (done !== null && done.message !== null && done.message !== "" && done.dateText !== "") {
      events.push({ ...done, message: done.message });
    }
    pending = null;
  };
  for (const match of page.matchAll(EVENT_PART_RE)) {
    const kind = match[1];
    const text = cleanText(match[2] ?? "");
    if (kind === "date" || kind === "time") {
      flush();
      if (kind === "date") {
        dateText = text;
      } else {
        pending = { dateText, timeText: text, message: null, location: null };
      }
    } else if (pending !== null && (kind === "message" || kind === "description")) {
      pending.message ??= text;
    } else if (pending !== null && kind === "location") {
      pending.location = text === "" ? null : text;
    }
  }
  flush();
  return events;
}

/** The proof-of-delivery photo's address from the delivery card, or null. */
function deliveryPhoto(page: string): string | null {
  const tags = [...page.matchAll(POD_IMG_RE)];
  if (tags.length === 0) return null;
  const fromTags = tags
    .flatMap((tag) => [...tag[0].matchAll(URL_ATTR_RE)].map((attr) => unescapeHtml(attr[1] ?? "")))
    .filter((url) => url !== "" && !PLACEHOLDER_RE.test(url));
  const photo = fromTags.find((url) => url.includes("/imageId-")) ?? fromTags[0];
  if (photo !== undefined) return photo;
  const loose = POD_URL_RE.exec(page)?.[0];
  return loose === undefined ? null : unescapeHtml(loose);
}

/** Reads a shipment-tracking page into carrier, tracking id, state and timeline. */
export function parseTrackPage(page: string): TrackPage {
  const state = pageState(page);
  const header = CARRIER_HEADER_RE.exec(page)?.[1];
  const carrierHeader = header === undefined || header === "" ? null : cleanText(header);
  const info = CARRIER_INFO_RE.exec(page)?.[1];
  const infoText = info === undefined ? null : cleanText(info.replace(/<[^>]*>/g, " "));
  const carrier =
    (infoText === null ? undefined : CARRIER_RE.exec(infoText)?.[1]) ??
    CARRIER_RE.exec(carrierHeader ?? page)?.[1];
  const trackingId =
    str(state["trackingId"]) ??
    (infoText === null ? undefined : TRACKING_ID_RE.exec(infoText)?.[1]) ??
    TRACKING_ID_RE.exec(page)?.[1] ??
    null;
  const mapTracking = state["mapTracking"];
  const countdown = state["timeUntilPredictedDeliveryWindowEnd"];
  const csrf =
    CSRF_WINDOW_RE.exec(page)?.[1] ??
    str(state["csrfToken"]) ??
    CSRF_INPUT_RE.exec(page)?.[1] ??
    CSRF_SCRIPT_RE.exec(page)?.[1] ??
    null;
  return {
    trackingId,
    carrierCode: carrier === undefined ? null : (own(CARRIER_ALIASES, carrier) ?? carrier),
    carrierHeader,
    timeZone: str(state["timezone"]),
    shortStatus: str(state["shortStatus"]),
    milestone: str(nested(state, "progressTracker", "lastReachedMilestone")),
    promiseMessage: str(nested(state, "promise", "promiseMessage")),
    windowEndsInMs: typeof countdown === "number" && Number.isFinite(countdown) ? countdown : null,
    events: parseEvents(page),
    csrfToken: csrf === null ? null : unescapeHtml(csrf),
    mapShown: (mapTracking !== null && typeof mapTracking === "object") || MAP_RE.test(page),
    // Only the callout is read from the map block; its destination coordinates never are.
    callout: str(nested(state, "mapTracking", "calloutMessage")),
    deliveryPhotoUrl: deliveryPhoto(page),
  };
}
