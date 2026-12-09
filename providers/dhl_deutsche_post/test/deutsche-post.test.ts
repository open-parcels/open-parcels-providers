import { describe, expect, it } from "vitest";
import { dhlDeutschePost } from "../../../src/carriers/dhl_deutsche_post/index.js";
import {
  DEUTSCHE_POST_FORMATS,
  formatOf,
  s10CheckDigit,
} from "../../../src/carriers/dhl_deutsche_post/post-formats.js";
import {
  DEUTSCHE_POST_STATUS,
  textStatus,
} from "../../../src/carriers/dhl_deutsche_post/post-status.js";
import {
  RateLimitedError,
  TransientError,
  UnexpectedResponseError,
} from "../../../src/provider/errors.js";
import { json, onPrefix, World } from "../harness.js";

// Made-up codes in Deutsche Post's shapes; none belongs to a real letter.
const REGISTERED = "RR123456785DE";
const MATRIX = "A0012345D60000123CEC";
const API = "GET www.deutschepost.de/int-verfolgen/data/search";

const event = (status: string, datum: string) => ({ datum, status });

function letter(code: string, details: Record<string, unknown>, verlauf: Record<string, unknown>) {
  return {
    id: code,
    hasCompleteDetails: true,
    sendungsinfo: { gesuchteSendungsnummer: code, sendungsrichtung: "ABGEHEND" },
    sendungsdetails: {
      sendungsnummern: { sendungsnummer: code },
      sendungsverlauf: { fortschritt: 1, maximalFortschritt: 2, events: [], ...verlauf },
      briefSendung: true,
      eingeschraenkteVerfolgung: true,
      ...details,
    },
  };
}

function notFound(code: string) {
  return {
    id: code,
    sendungsinfo: { gesuchteSendungsnummer: code },
    sendungsdetails: { sendungsverlauf: { fortschritt: 0, maximalFortschritt: 2, events: [] } },
    sendungNichtGefunden: { keineDatenVerfuegbar: true, briefNichtGefunden: true },
  };
}

const answer = (...sendungen: unknown[]) =>
  json({ sendungen, mergedAnonymousShipmentListIds: [], rateLimited: false });

describe("Deutsche Post formats", () => {
  it("accepts every valid test number and rejects every invalid one", () => {
    for (const entry of DEUTSCHE_POST_FORMATS.tracking_numbers) {
      for (const code of entry.test_numbers.valid) {
        expect(formatOf(code), code).toBe(entry.id);
      }
      for (const code of entry.test_numbers.invalid) {
        expect(formatOf(code), code).not.toBe(entry.id);
      }
    }
  });

  it("computes the S10 check digit, with its two special cases", () => {
    expect(s10CheckDigit("12345678")).toBe(5);
    // A remainder of 0 gives 5, of 1 gives 0.
    expect(s10CheckDigit("00000000")).toBe(5);
    expect(s10CheckDigit("00300000")).toBe(0);
  });
});

describe("Deutsche Post status texts", () => {
  it("maps every test sentence of the table", () => {
    for (const test of DEUTSCHE_POST_STATUS.tests) {
      expect(textStatus(test.input.text), test.input.text).toBe(test.status);
    }
  });
});

describe("Deutsche Post tracking", () => {
  it("asks once for a batch, maps the history and leaves unknown codes out", async () => {
    const world = new World(dhlDeutschePost, [
      onPrefix(
        API,
        answer(
          notFound(MATRIX),
          letter(
            REGISTERED,
            { produktName: "Einschreiben" },
            {
              status: "Die Sendung befindet sich in der Zustellung.",
              events: [
                event("Die Sendung befindet sich in der Zustellung.", "2026-12-02T07:10:00"),
                event("Die Sendung wurde eingeliefert.", "2026-12-01T16:05:00"),
                event("Die Sendung wurde im Briefzentrum bearbeitet.", "2026-12-01T22:40:00"),
              ],
            },
          ),
        ),
      ),
    ]);
    const result = await world.track([" rr 12345678 5 de", MATRIX]);

    expect(world.calls).toHaveLength(1);
    const url = world.calls[0]?.url;
    expect(url?.searchParams.get("piececode")).toBe(`${REGISTERED},${MATRIX}`);
    expect(url?.searchParams.get("language")).toBe("de");
    expect(result.snapshots).toHaveLength(1);
    expect(result.snapshots[0]).toMatchObject({
      carrier: "dhl_deutsche_post",
      trackingNumber: " rr 12345678 5 de",
      status: "out_for_delivery",
      delivered: false,
      rawStatus: "Die Sendung befindet sich in der Zustellung.",
      url: `https://www.deutschepost.de/de/s/sendungsverfolgung/verfolgen.html?piececode=${REGISTERED}`,
    });
    expect(result.snapshots[0]?.history.map((e) => e.status)).toEqual([
      "registered",
      "in_transit",
      "out_for_delivery",
    ]);
    // Naive times are Berlin's.
    expect(result.snapshots[0]?.history[0]?.at).toBe("2026-12-01T15:05:00.000Z");
  });

  it("asks in English when the connection says so and maps the English texts", async () => {
    const world = new World(dhlDeutschePost, [
      onPrefix(
        API,
        answer(
          letter(
            REGISTERED,
            {},
            { events: [event("The item has been delivered.", "2026-12-03T10:00:00+01:00")] },
          ),
        ),
      ),
    ]);
    const [parcel] = (await world.track([REGISTERED], { language: "en" })).snapshots;
    expect(world.calls[0]?.url.searchParams.get("language")).toBe("en");
    expect(parcel).toMatchObject({ status: "delivered", delivered: true });
    expect(parcel?.deliveredAt).toBe("2026-12-03T09:00:00.000Z");
  });

  it("trusts the delivered flag and keeps a returned letter returning", async () => {
    const delivered = new World(dhlDeutschePost, [
      onPrefix(
        API,
        answer(
          letter(
            REGISTERED,
            { istZugestellt: true },
            { fortschritt: 2, datumAktuellerStatus: "2026-12-03T11:00:00+01:00" },
          ),
        ),
      ),
    ]);
    const [parcel] = (await delivered.track([REGISTERED])).snapshots;
    expect(parcel).toMatchObject({
      status: "delivered",
      deliveredAt: "2026-12-03T10:00:00.000Z",
    });

    const returned = new World(dhlDeutschePost, [
      onPrefix(API, answer(letter(REGISTERED, { istZugestellt: true, retoure: true }, {}))),
    ]);
    const [back] = (await returned.track([REGISTERED])).snapshots;
    expect(back).toMatchObject({ status: "returning", delivered: false, deliveredAt: null });
  });

  it("never says delivered from the top of a letter's ladder alone", async () => {
    const world = new World(dhlDeutschePost, [
      onPrefix(API, answer(letter(MATRIX, {}, { fortschritt: 2, maximalFortschritt: 2 }))),
    ]);
    const [parcel] = (await world.track([MATRIX])).snapshots;
    expect(parcel).toMatchObject({ status: "in_transit", delivered: false });
  });

  it("reports an unknown event text", async () => {
    const world = new World(dhlDeutschePost, [
      onPrefix(
        API,
        answer(letter(REGISTERED, {}, { events: [event("Teleportiert.", "2026-12-01T10:00:00")] })),
      ),
    ]);
    const [parcel] = (await world.track([REGISTERED])).snapshots;
    expect(parcel?.history[0]?.status).toBeNull();
    expect(world.unknown).toEqual(["status_text:Teleportiert."]);
  });

  it("sends only letters to deutschepost.de; everything else goes to DHL", async () => {
    const parcels = new World(dhlDeutschePost, [
      onPrefix("GET api-gw.dhlparcel.nl/track-trace", json([])),
    ]);
    const result = await parcels.track(["00340434123456789012", "RR123456784DE", "../x"]);
    expect(result.snapshots).toEqual([]);
    expect(parcels.calls.map((call) => call.key.split("?")[0])).toEqual([
      "GET api-gw.dhlparcel.nl/track-trace",
    ]);
    const letters = new World(dhlDeutschePost, [onPrefix(API, json({ sendungen: [] }))]);
    await letters.track([REGISTERED, MATRIX]);
    expect(letters.calls.map((call) => call.key.split("?")[0])).toEqual([API]);
  });

  it("stops on a rate limit, an error status and an answer that is no JSON", async () => {
    const limited = new World(dhlDeutschePost, [onPrefix(API, json({ rateLimited: true }))]);
    await expect(limited.track([REGISTERED])).rejects.toBeInstanceOf(RateLimitedError);
    const failing = new World(dhlDeutschePost, [onPrefix(API, json({}, 503))]);
    await expect(failing.track([REGISTERED])).rejects.toBeInstanceOf(TransientError);
    const page = new World(dhlDeutschePost, [
      onPrefix(API, new Response("<html>check</html>", { status: 200 })),
    ]);
    await expect(page.track([REGISTERED])).rejects.toBeInstanceOf(UnexpectedResponseError);
  });
});
