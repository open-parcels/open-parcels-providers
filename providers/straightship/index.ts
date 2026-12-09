import { z } from "zod";
import {
  carrierPattern,
  defineCarrier,
  TransientError,
  type ProviderContext,
  trackEach,
} from "../../provider/api.js";
import { CARRIER_ID, pageSnapshot } from "./parse.js";

const HOST = "straightship.com";
const CODE_PATTERN = carrierPattern("straightship");

const configSchema = z.looseObject({});
type Config = z.infer<typeof configSchema>;
const secretSchema = z.null();

function track(context: ProviderContext<Config, null>, barcodes: readonly string[]) {
  const report = (text: string): void => {
    context.reportUnknown("status_text", text);
  };
  return trackEach(barcodes, CODE_PATTERN, async (barcode) => {
    const code = encodeURIComponent(barcode.toUpperCase());
    const response = await context.http.request(
      new URL(`https://${HOST}/track-your-shipment/tracking-id/${code}/`),
      { headers: { accept: "text/html" }, maxBytes: 2_000_000 },
    );
    if (response.status !== 200) {
      throw new TransientError(`Straightship answered HTTP ${response.status}.`);
    }
    return pageSnapshot(response.body, barcode, report);
  });
}

export const straightship = defineCarrier<Config, null>({
  id: CARRIER_ID,
  configSchema,
  secretSchema,
  signIn: { type: "none" },
  http: {
    limits: {
      [HOST]: { intervalMs: 10_000, burst: 1 },
      "*": { intervalMs: 10_000, burst: 1 },
    },
  },
  track,
});
