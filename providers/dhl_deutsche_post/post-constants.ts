/** Endpoints and fixed values of Deutsche Post's public letter tracking. */

export const LABEL = "Deutsche Post";

export const TRACKING_HOST = "www.deutschepost.de";
/** The keyless lookup behind deutschepost.de's own tracking page; one request answers a batch. */
export const TRACKING_URL = `https://${TRACKING_HOST}/int-verfolgen/data/search`;
/** Codes per request; a long list is split rather than sent as one huge query. */
export const BATCH = 10;

/** The languages the lookup writes its status texts in. */
export const LANGUAGES = ["de", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "de";

/** deutschepost.de's tracking page for one code. */
export function publicTrackingUrl(code: string, language: Language = DEFAULT_LANGUAGE): string {
  const url = new URL(`https://${TRACKING_HOST}/${language}/s/sendungsverfolgung/verfolgen.html`);
  url.searchParams.set("piececode", code);
  return url.toString();
}
