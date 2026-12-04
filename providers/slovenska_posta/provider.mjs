// Built by tools/build-bundles.mjs from this folder's sources; do not edit.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// providers/slovenska_posta/index.ts
var slovenska_posta_exports = {};
__export(slovenska_posta_exports, {
  slovenskaPosta: () => slovenskaPosta
});
import { z } from "zod";
import {
  carrierPattern,
  asObject as asObject2,
  defineCarrier,
  readJson,
  text as text2,
  TransientError,
  UnexpectedResponseError
} from "open-parcels/provider";

// providers/slovenska_posta/parse.ts
import {
  ruleStatus,
  asArray,
  asObject,
  isoTime,
  newestFirst,
  snapshot,
  text,
  rulesTrackingUrl
} from "open-parcels/provider";
var CARRIER_ID = "slovenska_posta";
var STRINGS = { numbers: false };
var LOCAL_TIME = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?$/;
function localDate(value) {
  const raw = text(value, STRINGS);
  if (raw === null) {
    return null;
  }
  if (LOCAL_TIME.test(raw)) {
    return isoTime(raw, { naive: { zone: "Europe/Bratislava" } });
  }
  return isoTime(raw, { naive: "reject" });
}
function mapState(code) {
  return ruleStatus(CARRIER_ID, code);
}
function rawStatus(event) {
  const code = text(event["stateCode"], STRINGS);
  const detail = text(event["detailDescription"], STRINGS) ?? text(event["detailCode"], STRINGS);
  return code !== null && detail !== null && detail !== code ? `${code}: ${detail}` : code ?? detail;
}
function resultSnapshot(raw, barcode, report) {
  const events = asArray(raw["events"]).map((event) => asObject(event));
  const found = [];
  for (const event of events) {
    const at = localDate(event["localDate"]);
    if (at !== null) {
      found.push({ at, event });
    }
  }
  const dated = newestFirst(found);
  const history = dated.map(({ at, event }) => ({
    at,
    status: mapState(text(event["stateCode"], STRINGS)),
    rawStatus: rawStatus(event) ?? "?",
    location: text(asObject(event["postOffice"])["name"], STRINGS)
  }));
  const latest = dated[0];
  const code = latest === void 0 ? null : text(latest.event["stateCode"], STRINGS);
  const status = mapState(code);
  if (code !== null && status === null) {
    report(code);
  }
  const atPoint = status === "at_pickup_point";
  return snapshot({
    carrier: CARRIER_ID,
    trackingNumber: barcode,
    status,
    rawStatus: latest === void 0 ? null : rawStatus(latest.event),
    deliveredAt: status === "delivered" ? latest?.at ?? null : null,
    pickup: atPoint,
    pickupPoint: atPoint && latest !== void 0 ? text(asObject(latest.event["postOffice"])["name"], STRINGS) : null,
    url: rulesTrackingUrl(CARRIER_ID, barcode),
    history,
    raw
  });
}

// providers/slovenska_posta/index.ts
var HOST = "api.posta.sk";
var BATCH_SIZE = 100;
var CODE_PATTERN = carrierPattern("slovenska_posta");
var configSchema = z.looseObject({});
var secretSchema = z.null();
async function lookUpBatch(http, codes) {
  const url = new URL(`https://${HOST}/tracking`);
  url.searchParams.set("q", codes.join(","));
  url.searchParams.set("l", "en");
  url.searchParams.set("p", "1");
  const response = await http.request(url, { headers: { accept: "application/json" } });
  if (response.status !== 200) {
    throw new TransientError(`Slovenská pošta answered HTTP ${response.status}.`);
  }
  const results = asObject2(readJson(response, "Slovenská pošta"))["results"];
  if (!Array.isArray(results)) {
    throw new UnexpectedResponseError("Slovenská pošta answered without a result list.");
  }
  const byNumber = /* @__PURE__ */ new Map();
  for (const item of results) {
    const result = asObject2(item);
    const number = text2(result["number"], STRINGS);
    if (number !== null && result["status"] !== "invalid_format") {
      byNumber.set(number.toUpperCase(), result);
    }
  }
  return byNumber;
}
async function track(context, barcodes) {
  const codes = barcodes.filter((code) => CODE_PATTERN.test(code));
  const snapshots = [];
  const report = (code) => {
    context.reportUnknown("status_code", code);
  };
  for (let start = 0; start < codes.length; start += BATCH_SIZE) {
    const chunk = codes.slice(start, start + BATCH_SIZE);
    const results = await lookUpBatch(context.http, chunk);
    for (const code of chunk) {
      const raw = results.get(code.toUpperCase());
      const events = raw?.["events"];
      if (raw !== void 0 && Array.isArray(events) && events.length > 0) {
        snapshots.push(resultSnapshot(raw, code, report));
      }
    }
  }
  return { snapshots, complete: true };
}
var slovenskaPosta = defineCarrier({
  id: CARRIER_ID,
  configSchema,
  secretSchema,
  signIn: { type: "none" },
  http: {
    limits: {
      [HOST]: { intervalMs: 1e4, burst: 1 },
      "*": { intervalMs: 1e4, burst: 1 }
    }
  },
  track
});

// slovenska_posta.entry.ts
var values = Object.values(slovenska_posta_exports);
var objects = values.filter((value) => typeof value === "object" && value !== null);
var functions = values.filter((value) => typeof value === "function");
if (objects.length > 1 || objects.length === 0 && functions.length !== 1) {
  throw new Error("providers/slovenska_posta/index.ts must export one provider");
}
var slovenska_posta_entry_default = objects.length === 1 ? objects[0] : functions[0]();
export {
  slovenska_posta_entry_default as default
};
