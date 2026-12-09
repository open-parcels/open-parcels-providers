import { z } from "zod";
import { defineCarrier, type ProviderContext, trackEach } from "../../provider/api.js";
import { CARRIER_ID, TRACKING_HOST } from "./shared.js";
import { BARCODE_PATTERN, lookUp, trackingSnapshot, untrackableSnapshot } from "./tracking.js";

const configSchema = z.looseObject({});
type Config = z.infer<typeof configSchema>;

/** The public tracking needs no sign-in. */
const secretSchema = z.null();
type Secret = z.infer<typeof secretSchema>;

function track(context: ProviderContext<Config, Secret>, barcodes: readonly string[]) {
  const report = (code: string): void => {
    context.reportUnknown("status_code", code);
  };
  // One at a time: the host limiter paces them, and an error stops the run before more go out.
  return trackEach(barcodes, BARCODE_PATTERN, async (barcode) => {
    const result = await lookUp(context.http, barcode);
    if (result === null) {
      return null;
    }
    if ("untrackable" in result) {
      context.reportUnknown("error_code", result.untrackable);
      return untrackableSnapshot(barcode, result.untrackable);
    }
    return trackingSnapshot(result.raw, barcode, report);
  });
}

export const orlenPaczka = defineCarrier<Config, Secret>({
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
