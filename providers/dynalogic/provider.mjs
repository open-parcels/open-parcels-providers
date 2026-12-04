// Built by tools/build-bundles.mjs from this folder's sources; do not edit.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// providers/dynalogic/index.ts
var dynalogic_exports = {};
__export(dynalogic_exports, {
  dynalogic: () => dynalogic
});
import { z } from "zod";
import {
  asObject,
  carrierPattern,
  defineCarrier,
  expectStatus,
  isoTime,
  newestFirst,
  num,
  objects,
  readObject,
  recipientPostcode,
  snapshot,
  text,
  trackEach,
  unknownReporter,
  zonedIso
} from "open-parcels/provider";
var CARRIER_ID = "dynalogic";
var HOST = "api.dynagroup.nl";
var ZONE = "Europe/Amsterdam";
var POSTCODE = z.string().transform((value) => value.replace(/\s+/g, "").toUpperCase()).pipe(z.string().regex(/^[1-9]\d{3}([A-Z]{2})?$/));
var configSchema = z.object({
  /** Orders are looked up by order number and the recipient's postcode, e.g. `1234AB`. */
  postalCode: POSTCODE.optional().meta({ title: "Postcode" })
});
var SCENARIOS = new Set(
  ["DEL", "PU", "SW", "RS", "DP", "COR"].flatMap((job) => [`${job}_DEF`, `${job}_FAIL`])
);
SCENARIOS.add("DEL_NB");
var FIRST_STEP = 1;
var LAST_STEP = 4;
var COMPLETE = 0;
var KNOWN_RESULTS = /* @__PURE__ */ new Set([0, 1, 3, 9, 11, 14, 22, 25, 27, 32, 52, 73, 76, 78, 79, 86]);
var ACTIVITY_TEXT_KEYS = ["Description", "ActivityDescription", "Text", "Name", "Status"];
var ADDRESSEE_NAME_KEYS = ["Name1", "Company", "Name", "FullName", "CompanyName"];
var PLAUSIBLE = carrierPattern("dynalogic");
function statusOf(scenario, step, code) {
  if (scenario?.endsWith("_FAIL") === true) {
    return "problem";
  }
  if (scenario === "RS_DEF") {
    return "returning";
  }
  if (code === COMPLETE && step === LAST_STEP) {
    return "delivered";
  }
  if (step === null) {
    return null;
  }
  if (step >= 3) {
    return "out_for_delivery";
  }
  return step === 2 ? "in_transit" : "registered";
}
function timestamp(value) {
  const raw = text(value);
  const compact = raw === null ? null : /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(raw);
  if (compact === null) {
    return isoTime(raw, { naive: { zone: ZONE }, epoch: "auto", epochStrings: true });
  }
  const n = (index) => Number(compact[index]);
  return zonedIso(
    { year: n(1), month: n(2), day: n(3), hour: n(4), minute: n(5), second: n(6) },
    ZONE
  );
}
async function lookUp(http, code, postalCode) {
  const url = new URL(
    `https://${HOST}/track-middleware/v1/transportorder/full/ordernumber/${encodeURIComponent(code)}/zipcode/${encodeURIComponent(postalCode.toLowerCase())}`
  );
  const response = await http.request(url, { headers: { accept: "application/json" } });
  if (response.status === 404) {
    return null;
  }
  expectStatus(response, "Dynalogic tracking");
  return readObject(response, "Dynalogic tracking");
}
function history(order) {
  const events = [];
  for (const activity of objects(order["Activities"])) {
    const at = timestamp(activity["ExecutedDateTime"]);
    const rawStatus = ACTIVITY_TEXT_KEYS.map((key) => text(activity[key])).find((value) => value !== null) ?? null;
    if (at !== null && rawStatus !== null) {
      events.push({ at, rawStatus, status: null, location: null });
    }
  }
  return newestFirst(events);
}
function receiver(order) {
  const addressee = order["Addressee"];
  if (typeof addressee === "string") {
    return text(addressee);
  }
  const block = asObject(addressee);
  return ADDRESSEE_NAME_KEYS.map((key) => text(block[key])).find((name) => name !== null) ?? null;
}
function toSnapshot(raw, barcode, report) {
  const rawScenario = text(raw["Scenario"])?.toUpperCase() ?? null;
  const scenario = rawScenario !== null && SCENARIOS.has(rawScenario) ? rawScenario : null;
  const rawStep = num(raw["ActiveStep"]);
  const step = rawStep !== null && rawStep >= FIRST_STEP && rawStep <= LAST_STEP ? rawStep : null;
  const code = num(raw["TransportResultCode"]);
  if (rawScenario !== null && scenario === null) {
    report(`scenario:${rawScenario}`);
  }
  if (rawStep !== null && step === null) {
    report(`step:${String(rawStep)}`);
  }
  if (code !== null && !KNOWN_RESULTS.has(code)) {
    report(`result:${String(code)}`);
  }
  const status = scenario === null && step === null ? null : statusOf(scenario, step, code);
  const parts = [raw["Scenario"], raw["ActiveStep"], raw["TransportResultCode"]].map(
    (part) => text(part) ?? "?"
  );
  const order = asObject(raw["OrderData"]);
  const events = history(order);
  const delivered = status === "delivered";
  return snapshot({
    carrier: CARRIER_ID,
    trackingNumber: barcode,
    status,
    rawStatus: parts.every((part) => part === "?") ? null : parts.join("/"),
    deliveredAt: delivered ? events[0]?.at ?? null : null,
    sender: text(order["CustomerName"]),
    receiver: receiver(order),
    history: events,
    raw
  });
}
async function track(context, barcodes) {
  const report = unknownReporter(context, "status");
  const postcode = recipientPostcode(context, context.config.postalCode, "Dynalogic", POSTCODE);
  return trackEach(barcodes, { plausible: PLAUSIBLE }, async (code, tracked) => {
    const raw = await lookUp(context.http, code, postcode);
    return raw === null ? null : toSnapshot(raw, tracked, report);
  });
}
var dynalogic = defineCarrier({
  id: CARRIER_ID,
  configSchema,
  secretSchema: z.null(),
  signIn: { type: "none" },
  http: {
    limits: { [HOST]: { intervalMs: 5e3, burst: 2 }, "*": { intervalMs: 1e4, burst: 1 } }
  },
  track
});

// dynalogic.entry.ts
var values = Object.values(dynalogic_exports);
var objects2 = values.filter((value) => typeof value === "object" && value !== null);
var functions = values.filter((value) => typeof value === "function");
if (objects2.length > 1 || objects2.length === 0 && functions.length !== 1) {
  throw new Error("providers/dynalogic/index.ts must export one provider");
}
var dynalogic_entry_default = objects2.length === 1 ? objects2[0] : functions[0]();
export {
  dynalogic_entry_default as default
};
