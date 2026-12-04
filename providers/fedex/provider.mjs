// Built by tools/build-bundles.mjs from this folder's sources; do not edit.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// providers/fedex/index.ts
var fedex_exports = {};
__export(fedex_exports, {
  fedex: () => fedex
});
import { z as z2 } from "zod";
import {
  carrierPattern,
  defineCarrier,
  snapshot,
  asObject as asObject2,
  num as num2,
  objects as objects2,
  text as text2,
  epoch,
  isoTime,
  newestFirst,
  ruleStatus,
  trackEach,
  unknownReporter,
  rulesTrackingUrl
} from "open-parcels/provider";

// providers/fedex/api.ts
import { createHash } from "node:crypto";
import { z } from "zod";
import {
  SignInRejectedError,
  TransientError,
  UnexpectedResponseError,
  asObject,
  isObject,
  num,
  objects,
  readJson,
  text
} from "open-parcels/provider";
var HOST = "apis.fedex.com";
var MARGIN_MS = 6e4;
var storedSchema = z.object({
  /** Which credentials the token belongs to; a changed key starts over. */
  base: z.string(),
  accessToken: z.string().min(1),
  expiresAt: z.number()
});
var fingerprint = (credentials) => createHash("sha256").update(credentials.clientId).digest("hex").slice(0, 16);
async function requestToken(deps, credentials) {
  const response = await deps.http.request(new URL(`https://${HOST}/oauth/token`), {
    method: "POST",
    headers: { accept: "application/json" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: credentials.clientId,
      client_secret: credentials.clientSecret
    })
  });
  if (response.status === 401 || response.status === 403) {
    throw new SignInRejectedError("FedEx refused the API key.");
  }
  if (response.status !== 200) {
    throw new TransientError(`FedEx's token endpoint answered HTTP ${response.status}.`);
  }
  const body = asObject(readJson(response, "FedEx's token endpoint"));
  const accessToken = text(body["access_token"]);
  const expiresIn = num(body["expires_in"]);
  if (accessToken === null || expiresIn === null) {
    throw new UnexpectedResponseError("FedEx's token response has no token.");
  }
  const stored = {
    base: fingerprint(credentials),
    accessToken,
    expiresAt: deps.clock.now().getTime() + Math.max(0, expiresIn * 1e3 - MARGIN_MS)
  };
  await deps.session.save(stored);
  return stored;
}
var FedExSession = class {
  constructor(deps, credentials) {
    this.deps = deps;
    this.credentials = credentials;
    const parsed = storedSchema.safeParse(deps.session.load());
    this.#stored = parsed.success && parsed.data.base === fingerprint(credentials) ? parsed.data : null;
  }
  deps;
  credentials;
  #stored;
  /** One renewal per run (a session lives for one run), never one per tracked code. */
  #renewed = false;
  async #token() {
    if (this.#stored === null || this.deps.clock.now().getTime() >= this.#stored.expiresAt) {
      this.#stored = await requestToken(this.deps, this.credentials);
    }
    return this.#stored.accessToken;
  }
  async #post(code) {
    return this.deps.http.request(new URL(`https://${HOST}/track/v1/trackingnumbers`), {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        authorization: `Bearer ${await this.#token()}`,
        "x-locale": "en_US"
      },
      body: JSON.stringify({
        includeDetailedScans: true,
        trackingInfo: [{ trackingNumberInfo: { trackingNumber: code } }]
      })
    });
  }
  /** The track result for one number; null when FedEx does not know it. */
  async track(code) {
    let response = await this.#post(code);
    if (response.status === 401 && !this.#renewed) {
      this.#renewed = true;
      this.#stored = null;
      response = await this.#post(code);
    }
    if (response.status === 401 || response.status === 403) {
      throw new SignInRejectedError("FedEx refused the token after renewing it.");
    }
    if (response.status !== 200) {
      throw new TransientError(`FedEx tracking answered HTTP ${response.status}.`);
    }
    const output = asObject(asObject(readJson(response, "FedEx tracking"))["output"]);
    const complete = output["completeTrackResults"];
    if (!Array.isArray(complete)) {
      throw new UnexpectedResponseError("FedEx tracking has no results.");
    }
    const result = objects(asObject(complete[0])["trackResults"])[0];
    if (result === void 0) {
      return null;
    }
    return isObject(result["error"]) && !isObject(result["latestStatusDetail"]) ? null : result;
  }
};

// providers/fedex/email-rules.ts
var FEDEX_EMAIL_RULES = [
  {
    id: "parcel-fedex",
    name: "FedEx shipment notifications",
    kind: "parcel",
    senders: {
      addresses: ["trackingupdates@fedex.com", "fedexcanada@fedex.com"]
    },
    carrier: "fedex",
    extractors: ["detect_tracking_numbers"],
    extract: {
      arrival: [
        {
          pattern: "(?<arrival>(?:scheduled delivery|estimated delivery|delivery)[^\\n]{0,80})",
          in: ["text"]
        }
      ]
    },
    status_keywords: [
      {
        status: "delivered",
        patterns: ["package has been delivered|packages have been delivered"],
        in: ["subject"]
      },
      {
        status: "problem",
        patterns: ["delivery exception|delayed|unable to deliver"]
      },
      {
        status: "out_for_delivery",
        patterns: ["scheduled for delivery today|out for delivery|delivery scheduled for today"]
      }
    ],
    default_status: "in_transit",
    require: ["tracking_number"],
    tests: [
      {
        fixture: "fedex-out-for-delivery.eml",
        time_zone: "America/Chicago",
        expect: [
          {
            ruleId: "parcel-fedex",
            carrier: "fedex",
            trackingNumbers: ["798765432104"],
            status: "out_for_delivery",
            arrival: {
              from: "2026-11-18T00:00:00-06:00",
              to: "2026-11-18T20:00:00-06:00",
              allDay: false
            }
          }
        ]
      }
    ]
  }
];

// providers/fedex/index.ts
var CARRIER_ID = "fedex";
var POUND_KG = 0.45359237;
var secretSchema = z2.object({
  clientId: z2.string().min(1).meta({ title: "Client ID" }),
  clientSecret: z2.string().min(1).meta({ title: "Client secret" })
});
var PLAUSIBLE = carrierPattern("fedex");
function place(location) {
  const block = asObject2(location);
  const parts = [block["city"], block["stateOrProvinceCode"], block["countryCode"]].map((part) => text2(part)).filter((part) => part !== null);
  return parts.length === 0 ? null : parts.join(", ");
}
function history(raw) {
  const events = [];
  for (const event of objects2(raw["scanEvents"])) {
    const at = isoTime(event["date"], { naive: "reject", epoch: "auto", epochStrings: true });
    const code = text2(event["eventType"]) ?? text2(event["derivedStatusCode"]);
    const rawStatus = text2(event["eventDescription"]) ?? code;
    if (at !== null && rawStatus !== null) {
      events.push({
        at,
        rawStatus,
        status: ruleStatus(CARRIER_ID, code),
        location: place(event["scanLocation"])
      });
    }
  }
  return newestFirst(events);
}
function weightKg(raw) {
  const weights = objects2(
    asObject2(asObject2(raw["packageDetails"])["weightAndDimensions"])["weight"]
  );
  const kg = num2(weights.find((weight) => weight["unit"] === "KG")?.["value"]);
  const lb = num2(weights.find((weight) => weight["unit"] === "LB")?.["value"]);
  return kg ?? (lb === null ? null : Math.round(lb * POUND_KG * 1e3) / 1e3);
}
function deliveredAt(raw) {
  const actual = asObject2(raw["deliveryDetails"])["actualDeliveryTimestamp"];
  const dated = objects2(raw["dateAndTimes"]).find((entry) => entry["type"] === "ACTUAL_DELIVERY");
  return isoTime(actual, { naive: "reject", epoch: "auto", epochStrings: true }) ?? isoTime(dated?.["dateTime"], { naive: "reject", epoch: "auto", epochStrings: true });
}
function toSnapshot(raw, barcode, report) {
  const latest = asObject2(raw["latestStatusDetail"]);
  const code = text2(latest["code"]) ?? text2(latest["derivedCode"]);
  const status = ruleStatus(CARRIER_ID, code);
  if (code !== null && status === null) {
    report(code);
  }
  const delivered = status === "delivered";
  const window = asObject2(asObject2(raw["estimatedDeliveryTimeWindow"])["window"]);
  const from = isoTime(window["begins"], { naive: "reject", epoch: "auto", epochStrings: true });
  const to = isoTime(window["ends"], { naive: "reject", epoch: "auto", epochStrings: true });
  return snapshot({
    carrier: CARRIER_ID,
    trackingNumber: barcode,
    status,
    rawStatus: text2(latest["statusByLocale"]) ?? text2(latest["description"]) ?? code,
    deliveredAt: delivered ? deliveredAt(raw) : null,
    expectedFrom: delivered ? null : from,
    expectedTo: delivered || epoch(to) === epoch(from) ? null : to,
    pickup: status === "at_pickup_point",
    pickupPoint: status === "at_pickup_point" ? place(latest["scanLocation"]) : null,
    url: rulesTrackingUrl(CARRIER_ID, barcode),
    weightKg: weightKg(raw),
    history: history(raw),
    raw
  });
}
async function track(context, barcodes) {
  const session = new FedExSession(context, context.secret);
  const report = unknownReporter(context, "status_code");
  return trackEach(barcodes, { plausible: PLAUSIBLE }, async (code, tracked) => {
    const raw = await session.track(code);
    return raw === null ? null : toSnapshot(raw, tracked, report);
  });
}
var fedex = defineCarrier({
  id: CARRIER_ID,
  emailRules: FEDEX_EMAIL_RULES,
  configSchema: z2.looseObject({}),
  secretSchema,
  signIn: { type: "api_key" },
  // The free API tier allows far more; a household never needs it.
  http: {
    limits: { [HOST]: { intervalMs: 3e3, burst: 3 }, "*": { intervalMs: 1e4, burst: 1 } }
  },
  track
});

// fedex.entry.ts
var values = Object.values(fedex_exports);
var objects3 = values.filter((value) => typeof value === "object" && value !== null);
var functions = values.filter((value) => typeof value === "function");
if (objects3.length > 1 || objects3.length === 0 && functions.length !== 1) {
  throw new Error("providers/fedex/index.ts must export one provider");
}
var fedex_entry_default = objects3.length === 1 ? objects3[0] : functions[0]();
export {
  fedex_entry_default as default
};
