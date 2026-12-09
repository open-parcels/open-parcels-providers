import { z } from "zod";
import {
  carrierPattern,
  defineCarrier,
  TransientError,
  type ProviderContext,
  trackEach,
} from "../../provider/api.js";
import { CARRIER_ID, pageSnapshot } from "./parse.js";

const HOST = "packages.speedeedelivery.com";
const CODE_PATTERN = carrierPattern("speedee");
const MAX_PAGE_BYTES = 2_000_000;

const configSchema = z.looseObject({});
type Config = z.infer<typeof configSchema>;
const secretSchema = z.null();

function track(context: ProviderContext<Config, null>, barcodes: readonly string[]) {
  const report = (text: string): void => {
    context.reportUnknown("status_text", text);
  };
  return trackEach(barcodes, CODE_PATTERN, async (barcode) => {
    const url = new URL(`https://${HOST}/package_progress.php`);
    url.searchParams.set("barcode", barcode);
    // A redirect means the page moved or blocked us; never follow it.
    const response = await context.http.request(url, {
      redirect: "manual",
      maxBytes: MAX_PAGE_BYTES,
      headers: { accept: "text/html" },
    });
    if (response.status === 404) {
      return null;
    }
    if (response.status !== 200) {
      throw new TransientError(`Spee-Dee answered HTTP ${response.status}.`);
    }
    return pageSnapshot(response.body, barcode, report);
  });
}

export const speeDee = defineCarrier<Config, null>({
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
