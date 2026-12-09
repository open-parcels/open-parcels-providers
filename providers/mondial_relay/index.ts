import { z } from "zod";
import {
  carrierKey,
  defineCarrier,
  InvalidConfigError,
  recipientPostcode,
  SignInRejectedError,
  postcodeSchema,
  type ProviderContext,
  trackEach,
} from "../../provider/api.js";
import {
  ACCOUNT_HOST,
  accountSignIn,
  BFF_HOST,
  fetchAccountParcels,
  type AccountSecret,
} from "./account.js";
import { CARRIER_ID, TRACKING_HOST } from "./shared.js";
import { trackingSnapshot, type Reporter } from "./snapshot.js";
import {
  BARCODE_PATTERN,
  isPlausibleBarcode,
  isPlausiblePostcode,
  TrackingRun,
} from "./tracking.js";

/**
 * A tracking connection is one recipient postcode: the lookup needs it next to every code. An account
 * connection signs in to the app's account in one market, which decides the sign-in page.
 */
const configSchema = z.looseObject({
  /** Renamed from `postcode` (OP-115); migration 0036 moved stored settings over. */
  postalCode: postcodeSchema({ pattern: /^[\s\S]{3,10}$/ })
    .optional()
    .meta({ title: "Postcode" }),
  market: z.enum(["FR", "BE", "NL", "ES", "PT"]).optional().meta({ title: "Market" }),
});
type Config = z.infer<typeof configSchema>;

const secretSchema = z
  .object({
    refreshToken: z.string().min(1).meta({ title: "Refresh token" }),
    deviceId: z.string().min(1).meta({ title: "Device ID" }),
  })
  .nullable();
type Secret = AccountSecret | null;

async function track(context: ProviderContext<Config, Secret>, barcodes: readonly string[]) {
  const wanted = barcodes.filter(isPlausibleBarcode);
  if (wanted.length === 0) {
    return { snapshots: [], complete: false };
  }
  // Without a usable postcode no code can be looked up: a settings problem, never "not found".
  const postcode = recipientPostcode(context, context.config.postalCode, "Mondial Relay");
  if (!isPlausiblePostcode(postcode)) {
    throw new InvalidConfigError("Mondial Relay's tracking needs the recipient's postcode.");
  }
  const report: Reporter = {
    step: (key) => {
      context.reportUnknown("step", key);
    },
    deliveryMode: (mode) => {
      context.reportUnknown("delivery_mode", mode);
    },
  };
  const run = await TrackingRun.open(context.http);
  // One at a time: the host limiter paces them, and an error stops the run before more go out.
  return trackEach(wanted, BARCODE_PATTERN, async (barcode) => {
    const expedition = await run.lookUp(barcode, postcode);
    return expedition === null ? null : trackingSnapshot(expedition, barcode, report);
  });
}

export const mondialRelay = defineCarrier<Config, Secret>({
  id: CARRIER_ID,
  configSchema,
  secretSchema,
  signIn: [accountSignIn<Config>(), { type: "none", kinds: ["tracking"] }],
  http: {
    limits: {
      [TRACKING_HOST]: { intervalMs: 5_000, burst: 2 },
      [ACCOUNT_HOST]: { intervalMs: 10_000, burst: 2 },
      [BFF_HOST]: { intervalMs: 4_000, burst: 2 },
      "*": { intervalMs: 10_000, burst: 1 },
    },
    userAgent: {
      value: carrierKey(CARRIER_ID, "browser_user_agent"),
      reason: "The public tracking page refuses requests that do not look like a browser.",
    },
  },
  track,
  async fetchAccount(context) {
    if (context.secret === null) {
      throw new SignInRejectedError("Sign in to your Mondial Relay account first.");
    }
    return fetchAccountParcels(context, context.secret);
  },
});
