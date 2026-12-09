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
  ruleFieldsStatus,
  rulesStatus,
  snapshot,
  text,
  trackEach,
  unknownReporter,
  zonedIso,
  type Json,
  type ParcelSnapshot,
  type ParcelStatus,
  type ProviderContext,
  type ProviderHttp,
  type SnapshotEvent,
} from "../../provider/api.js";

const CARRIER_ID = "dynalogic";
const HOST = "api.dynagroup.nl";
const ZONE = "Europe/Amsterdam";

/** A Dutch or Belgian postcode, cleaned: `1234AB` or `1234`. */
const POSTCODE = z
  .string()
  .transform((value) => value.replace(/\s+/g, "").toUpperCase())
  .pipe(z.string().regex(/^[1-9]\d{3}([A-Z]{2})?$/));

const configSchema = z.object({
  /** Orders are looked up by order number and the recipient's postcode, e.g. `1234AB`. */
  postalCode: POSTCODE.optional().meta({ title: "Postcode" }),
});
type Config = z.infer<typeof configSchema>;

const ACTIVITY_TEXT_KEYS = ["Description", "ActivityDescription", "Text", "Name", "Status"];
const ADDRESSEE_NAME_KEYS = ["Name1", "Company", "Name", "FullName", "CompanyName"];

const PLAUSIBLE = carrierPattern("dynalogic");

/**
 * Dynalogic has no status field; the scenario (job type plus outcome), the active step of a
 * four-step ladder and the result code together describe where the order is. The shared table
 * maps them as `fields`, and lists the values seen on real orders as `scenario:`, `step:` and
 * `result:` codes; any other value is reported and left out.
 */
function statusOf(
  parts: Readonly<Record<"scenario" | "step" | "result", string | null>>,
  report: (key: string) => void,
): ParcelStatus | null {
  const fields: Record<string, string> = {};
  for (const [name, value] of Object.entries(parts)) {
    if (value === null) {
      continue;
    }
    if (rulesStatus(CARRIER_ID, { code: `${name}:${value}` }) === null) {
      report(`${name}:${value}`);
    } else {
      fields[name] = value;
    }
  }
  return Object.keys(fields).length === 0 ? null : ruleFieldsStatus(CARRIER_ID, fields);
}

/** A step or result code as the table writes it (`04` and `4` are one step). */
function numeric(value: unknown): string | null {
  const n = num(value);
  return n === null ? null : String(n);
}

/** `20261118093000` (local Dutch time) or ISO 8601. */
function timestamp(value: unknown): string | null {
  const raw = text(value);
  const compact = raw === null ? null : /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(raw);
  if (compact === null) {
    return isoTime(raw, { naive: { zone: ZONE }, epoch: "auto", epochStrings: true });
  }
  const n = (index: number): number => Number(compact[index]);
  return zonedIso(
    { year: n(1), month: n(2), day: n(3), hour: n(4), minute: n(5), second: n(6) },
    ZONE,
  );
}

async function lookUp(http: ProviderHttp, code: string, postalCode: string): Promise<Json | null> {
  const url = new URL(
    `https://${HOST}/track-middleware/v1/transportorder/full/ordernumber/${encodeURIComponent(code)}/zipcode/${encodeURIComponent(postalCode.toLowerCase())}`,
  );
  const response = await http.request(url, { headers: { accept: "application/json" } });
  if (response.status === 404) {
    return null;
  }
  expectStatus(response, "Dynalogic tracking");
  return readObject(response, "Dynalogic tracking");
}

function history(order: Json): SnapshotEvent[] {
  const events: SnapshotEvent[] = [];
  for (const activity of objects(order["Activities"])) {
    const at = timestamp(activity["ExecutedDateTime"]);
    const rawStatus =
      ACTIVITY_TEXT_KEYS.map((key) => text(activity[key])).find((value) => value !== null) ?? null;
    // An activity is free text with no canonical meaning, so it never carries a status.
    if (at !== null && rawStatus !== null) {
      events.push({ at, rawStatus, status: null, location: null });
    }
  }
  return newestFirst(events);
}

function receiver(order: Json): string | null {
  const addressee = order["Addressee"];
  if (typeof addressee === "string") {
    return text(addressee);
  }
  const block = asObject(addressee);
  return ADDRESSEE_NAME_KEYS.map((key) => text(block[key])).find((name) => name !== null) ?? null;
}

function toSnapshot(raw: Json, barcode: string, report: (key: string) => void): ParcelSnapshot {
  const status = statusOf(
    {
      scenario: text(raw["Scenario"])?.toUpperCase() ?? null,
      step: numeric(raw["ActiveStep"]),
      result: numeric(raw["TransportResultCode"]),
    },
    report,
  );
  const parts = [raw["Scenario"], raw["ActiveStep"], raw["TransportResultCode"]].map(
    (part) => text(part) ?? "?",
  );
  const order = asObject(raw["OrderData"]);
  const events = history(order);
  const delivered = status === "delivered";
  return snapshot({
    carrier: CARRIER_ID,
    trackingNumber: barcode,
    status,
    rawStatus: parts.every((part) => part === "?") ? null : parts.join("/"),
    deliveredAt: delivered ? (events[0]?.at ?? null) : null,
    sender: text(order["CustomerName"]),
    receiver: receiver(order),
    history: events,
    raw,
  });
}

async function track(context: ProviderContext<Config, unknown>, barcodes: readonly string[]) {
  const report = unknownReporter(context, "status");
  const postcode = recipientPostcode(context, context.config.postalCode, "Dynalogic", POSTCODE);
  return trackEach(barcodes, { plausible: PLAUSIBLE }, async (code, tracked) => {
    const raw = await lookUp(context.http, code, postcode);
    return raw === null ? null : toSnapshot(raw, tracked, report);
  });
}

/** Dynalogic (Netherlands, Belgium): heavy and two-person deliveries, tracked by order number. */
export const dynalogic = defineCarrier<Config, unknown>({
  id: CARRIER_ID,
  configSchema,
  secretSchema: z.null(),
  signIn: { type: "none" },
  http: {
    limits: { [HOST]: { intervalMs: 5_000, burst: 2 }, "*": { intervalMs: 10_000, burst: 1 } },
  },
  track,
});
