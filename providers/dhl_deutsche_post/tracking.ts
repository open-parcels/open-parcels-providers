import {
  mergeSnapshots,
  type BackendAnswer,
  type FetchResult,
  type Json,
  type ParcelSnapshot,
  type ProviderContext,
} from "../../provider/api.js";
import { fetchGateway, normalizeGateway } from "./gateway.js";
import { fetchIberia, iberiaShaped, normalizeIberia } from "./iberia.js";
import { lookUpPublic, publicSnapshot } from "./pl-public.js";
import { fetchSweden, normalizeSweden } from "./sweden.js";
import { fetchUnified, normalizeUnified } from "./unified.js";

type Deps = Pick<ProviderContext<unknown, unknown>, "http" | "reportUnknown">;

/** Regional back ends asked in addition to the gateway; off unless the connection turns them on. */
export interface Regional {
  /** DHL eCommerce Iberia (Spain and Portugal): one request per code. */
  readonly iberia: boolean;
  /** DHL Freight Sweden: one request for every ten-character code. */
  readonly sweden: boolean;
  /**
   * Mój DHL (Poland): one batch for every code, behind a proof-of-work challenge; skipped when the
   * connection has a key for DHL's official API, which covers Polish parcels itself.
   */
  readonly poland: boolean;
}

const NO_REGIONAL: Regional = { iberia: false, sweden: false, poland: false };

/** Pasted codes are trimmed and upper-cased: the gateway is case-sensitive. */
function normalizeCode(code: string): string {
  return code.replace(/\s+/g, "").toUpperCase();
}

/**
 * Looks codes up on every back end that can answer them: the keyless gateway in one batch, the
 * regional back ends the connection turned on, then DHL's official API when the user gave a key. A
 * failing back end fails the run (it is retried with backoff), so a missing code always means
 * "not found", never "not asked".
 */
export async function trackCodes(
  deps: Deps,
  apiKey: string | null,
  barcodes: readonly string[],
  regional: Regional = NO_REGIONAL,
): Promise<FetchResult> {
  const codes = barcodes.map((code) => ({ code, key: normalizeCode(code) }));
  const keys = codes.map((c) => c.key);
  const gateway = await fetchGateway(deps, keys);
  const sweden = regional.sweden ? await fetchSweden(deps, keys) : new Map<string, Json>();
  // With the user's key the official API answers Polish parcels too (service `parcel-pl`), so
  // Mój DHL's public lookup and its proof of work are skipped (OP-108, option D).
  const poland =
    regional.poland && apiKey === null
      ? await lookUpPublic(deps.http, keys)
      : new Map<string, Json>();
  const reportPl = (key: string): void => {
    deps.reportUnknown("status_code", key);
  };
  const snapshots: ParcelSnapshot[] = [];
  for (const { code, key } of codes) {
    const answers: BackendAnswer[] = [];
    const fromGateway = gateway.get(key);
    if (fromGateway !== undefined) {
      answers.push({ backend: "gateway", parcel: normalizeGateway(deps, code, fromGateway) });
    }
    const fromSweden = sweden.get(key);
    if (fromSweden !== undefined) {
      answers.push({ backend: "sweden", parcel: normalizeSweden(deps, code, fromSweden) });
    }
    const fromPoland = poland.get(key);
    if (fromPoland !== undefined) {
      answers.push({ backend: "poland", parcel: publicSnapshot(code, fromPoland, reportPl) });
    }
    if (regional.iberia && iberiaShaped(key)) {
      const fromIberia = await fetchIberia(deps, key);
      if (fromIberia !== null) {
        answers.push({ backend: "iberia", parcel: normalizeIberia(deps, code, fromIberia) });
      }
    }
    if (apiKey !== null) {
      const shipment = await fetchUnified(deps, apiKey, key);
      if (shipment !== null) {
        answers.push({ backend: "unified", parcel: normalizeUnified(deps, code, shipment) });
      }
    }
    const merged = mergeSnapshots(answers, ["sender", "receiver", "weightKg"]);
    if (merged !== null) {
      snapshots.push(merged);
    }
  }
  return { snapshots, complete: true };
}
