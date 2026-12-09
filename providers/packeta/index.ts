import { z } from "zod";
import { defineCarrier, type ProviderContext, trackEach } from "../../provider/api.js";
import { CARRIER_ID, TRACKING_HOST } from "./shared.js";
import { BARCODE_PATTERN, lookUp, trackingSnapshot } from "./tracking.js";

const configSchema = z.looseObject({});
type Config = z.infer<typeof configSchema>;

const secretSchema = z.null();
type Secret = z.infer<typeof secretSchema>;

function track(context: ProviderContext<Config, Secret>, barcodes: readonly string[]) {
  const reportCode = (code: string): void => {
    context.reportUnknown("status_code", code);
  };
  const reportText = (sentence: string): void => {
    context.reportUnknown("event_text", sentence);
  };
  return trackEach(barcodes, BARCODE_PATTERN, async (barcode) => {
    const raw = await lookUp(context.http, barcode);
    return raw === null ? null : trackingSnapshot(raw, barcode, reportCode, reportText);
  });
}

/** Packeta, sold as Zásilkovna in Czechia; one keyless tracking endpoint serves both. */
export const packeta = defineCarrier<Config, Secret>({
  id: CARRIER_ID,
  configSchema,
  secretSchema,
  signIn: { type: "none" },
  http: {
    limits: {
      [TRACKING_HOST]: { intervalMs: 5_000, burst: 2 },
      "*": { intervalMs: 10_000, burst: 1 },
    },
  },
  track,
});
