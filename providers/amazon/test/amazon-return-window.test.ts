import { readFileSync } from "node:fs";
import path from "node:path";
import { loadRules } from "open-parcels-rules";
import { describe, expect, it } from "vitest";
import { readAccount, type AmazonContext } from "../../../src/carriers/amazon/account.js";
import { readsAsStatus } from "../../../src/carriers/amazon/build.js";
import { amazonCarrier } from "../../../src/carriers/amazon/index.js";
import { parseOrderList } from "../../../src/carriers/amazon/order-cards.js";
import { FakeClock } from "../../helpers.js";
import { fakeContext, fakeNetwork, html, json } from "../harness.js";
import { cookieExchange, ordersPage, trackPage, type TileSpec } from "./amazon-fixtures.js";

/**
 * The return window ("Return or Withdraw: Eligible until 15 January 2027") from the orders page
 * to the order's `returnUntil`. The storefront encrypts its order cards for script-running
 * browsers and sends the plain cards for `?disableCsd=no-js`.
 */

const FIXTURES = path.join(import.meta.dirname, "..", "..", "fixtures", "orders", "amazon");
const EN = readFileSync(path.join(FIXTURES, "orders-en-plain.html"), "utf8");
const DE = readFileSync(path.join(FIXTURES, "orders-de-plain.html"), "utf8");

const rules = loadRules();
const plugin = amazonCarrier(rules);
const isStatus = (text: string): boolean => readsAsStatus(rules, text);
const REFRESH = ["Atnr", "made", "up"].join("|");

/** One encrypted order card as the storefront sends it to a browser. */
const ENCRYPTED_CARD =
  `<div class="order-card js-order-card"><div class="csd-encrypted-sensitive" ` +
  `id="00000000-0000-4000-8000-000000000000"><noscript><meta http-equiv="refresh" ` +
  `content="0;url=?disableCsd=no-js"></noscript></div></div>`;

/** The orders page with encrypted cards and only the compact item lines in plain text. */
function encryptedPage(lines: readonly TileSpec[]): string {
  return ordersPage(lines).replace("</h1>", `</h1>${ENCRYPTED_CARD}${ENCRYPTED_CARD}`);
}

const EN_LINES: readonly TileSpec[] = [
  {
    orderId: "900-0000000-0000301",
    shipmentId: "MadeUpShip31",
    title: "Made-up kettle, steel",
    status: "Delivered 7 December",
    placed: "5 December 2026",
  },
  {
    orderId: "900-0000000-0000302",
    title: "Made-up tea towel",
    status: "Delivered 3 November",
    placed: "1 November 2026",
  },
];

/** A storefront that encrypts the orders list unless asked not to. */
function account(plain: string, lines: readonly TileSpec[] = EN_LINES) {
  const network = fakeNetwork([
    ({ url }) => {
      if (url.pathname === "/ap/exchangetoken/cookies") return json(cookieExchange("amazon.de"));
      if (url.pathname.endsWith("/your-orders/orders")) {
        return html(url.searchParams.get("disableCsd") === "no-js" ? plain : encryptedPage(lines));
      }
      if (url.pathname === "/gp/your-account/ship-track") {
        return html(trackPage({ trackingId: "TBA000000031", shortStatus: "DELIVERED" }));
      }
      return html("", 404);
    },
  ]);
  const fake = fakeContext(plugin, network.fetchImpl, {
    clock: new FakeClock("2026-12-08T10:00:00.000Z"),
  });
  const context: AmazonContext = {
    ...fake.base,
    config: { storefront: "amazon.de" },
    secret: { refreshToken: REFRESH, deviceSerial: "0123456789ABCDEF0123456789ABCDEF" },
  };
  return {
    context,
    unknown: fake.unknown,
    calls: () => network.calls.map((call) => `${call.url.pathname}${call.url.search}`),
  };
}

/** The window text is read with a little of what follows it; only its start is checked. */
const starts = (text: string): unknown => expect.stringMatching(new RegExp(`^${text}`));

const returnsOf = (result: Awaited<ReturnType<typeof readAccount>>) =>
  new Map(result.snapshots.map((s) => [s.order?.orderNumber, s.order?.returnUntil ?? null]));

describe("Amazon return window", () => {
  it("reads each item's window in the plain card layout", () => {
    const list = parseOrderList(EN, isStatus);
    expect(list.tiles.map((tile) => [tile.title, tile.statusText, tile.returnWindowText])).toEqual([
      ["Made-up kettle, steel", "Delivered 7 December", starts("Eligible until 15 January 2027")],
      ["Made-up mug", "Delivered 7 December", starts("Eligible until 31 January 2027")],
      ["Made-up tea towel", "Delivered 3 November", starts("Return window closed on 3 December")],
    ]);
    expect(list.tiles[0]?.imageUrl).toBe(
      "https://m.media-amazon.com/images/I/made-up-kettle._SS142_.jpg",
    );
    expect(list.tiles[1]?.imageUrl).toBe(
      "https://m.media-amazon.com/images/I/made-up-mug._SS142_.jpg",
    );
    expect(list.encrypted).toBe(0);
  });

  it("asks for the plain orders list and fills returnUntil in English", async () => {
    const { context, unknown, calls } = account(EN);
    const result = await readAccount(context, rules);
    // The earliest window among an order's items is the order's.
    expect(returnsOf(result)).toEqual(
      new Map([
        ["900-0000000-0000301", "2027-01-15"],
        ["900-0000000-0000302", "2026-12-03"],
      ]),
    );
    expect(result.orders?.map((order) => order.total?.amount)).toEqual([31.98, 8.5]);
    expect(calls().filter((call) => call.includes("/your-orders/orders"))).toEqual([
      "/your-orders/orders?disableCsd=no-js",
    ]);
    expect(unknown).not.toContain("page:orders_encrypted");
    expect(result.complete).toBe(true);
  });

  it("fills returnUntil from the German texts", async () => {
    const { context } = account(DE, [
      {
        orderId: "900-0000000-0000401",
        shipmentId: "MadeUpShip41",
        title: "Erfundener Wasserkocher",
        status: "Zugestellt: 7. Dezember",
      },
    ]);
    const result = await readAccount(context, rules);
    expect(returnsOf(result)).toEqual(
      new Map([
        ["900-0000000-0000401", "2027-01-15"],
        ["900-0000000-0000402", "2026-12-02"],
      ]),
    );
  });

  it("reports encrypted order cards and keeps the result incomplete", async () => {
    // Still encrypted with `disableCsd=no-js`: the compact lines are read, the gap is reported.
    const { context, unknown } = account(encryptedPage(EN_LINES));
    const result = await readAccount(context, rules);
    expect(unknown).toContain("page:orders_encrypted");
    expect(result.complete).toBe(false);
    expect(result.snapshots.map((s) => s.order?.orderNumber)).toEqual(
      expect.arrayContaining(["900-0000000-0000301"]),
    );
  });
});
