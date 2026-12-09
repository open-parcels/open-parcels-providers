import { z } from "zod";
import {
  BoundSession,
  SignInRejectedError,
  TransientError,
  UnexpectedResponseError,
  type HttpResponse,
  type ProviderContext,
  asObject,
  isObject,
  oauthToken,
  objects,
  readJson,
  type Json,
} from "../../provider/api.js";

export const HOST = "apis.fedex.com";
/** Tokens are renewed this long before FedEx says they expire. */
const MARGIN_MS = 60_000;

export interface Credentials {
  readonly clientId: string;
  readonly clientSecret: string;
}

const storedSchema = z.object({
  accessToken: z.string().min(1),
  expiresAt: z.number(),
});
type Stored = z.infer<typeof storedSchema>;

type Deps = Pick<ProviderContext<unknown, unknown>, "http" | "clock" | "session">;

/**
 * One token request with the user's own API key. Only an explicit refusal is a sign-in
 * problem; network errors and server errors stay transient and never count as a refusal.
 */
async function requestToken(
  deps: Deps,
  credentials: Credentials,
  session: BoundSession<Stored>,
): Promise<Stored> {
  const tokens = await oauthToken(deps.http, new URL(`https://${HOST}/oauth/token`), {
    carrier: "FedEx's token endpoint",
    grant: {
      grant_type: "client_credentials",
      client_id: credentials.clientId,
      client_secret: credentials.clientSecret,
    },
    refused: [401, 403],
    refusedMessage: "FedEx refused the API key.",
  });
  if (tokens.expiresInMs === null) {
    throw new UnexpectedResponseError("FedEx's token response has no token.");
  }
  const stored: Stored = {
    accessToken: tokens.accessToken,
    expiresAt: deps.clock.now().getTime() + Math.max(0, tokens.expiresInMs - MARGIN_MS),
  };
  await session.save(stored);
  return stored;
}

/** The access token of one connection: reused while valid, renewed when expired or refused once. */
export class FedExSession {
  /** Bound to the client id: a changed key starts over. */
  readonly #session: BoundSession<Stored>;
  #stored: Stored | null;
  /** One renewal per run (a session lives for one run), never one per tracked code. */
  #renewed = false;

  constructor(
    private readonly deps: Deps,
    private readonly credentials: Credentials,
  ) {
    this.#session = new BoundSession(deps.session, storedSchema, credentials.clientId);
    this.#stored = this.#session.load();
  }

  async #token(): Promise<string> {
    if (this.#stored === null || this.deps.clock.now().getTime() >= this.#stored.expiresAt) {
      this.#stored = await requestToken(this.deps, this.credentials, this.#session);
    }
    return this.#stored.accessToken;
  }

  async #post(code: string): Promise<HttpResponse> {
    return this.deps.http.request(new URL(`https://${HOST}/track/v1/trackingnumbers`), {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        authorization: `Bearer ${await this.#token()}`,
        "x-locale": "en_US",
      },
      body: JSON.stringify({
        includeDetailedScans: true,
        trackingInfo: [{ trackingNumberInfo: { trackingNumber: code } }],
      }),
    });
  }

  /** The track result for one number; null when FedEx does not know it. */
  async track(code: string): Promise<Json | null> {
    let response = await this.#post(code);
    if (response.status === 401 && !this.#renewed) {
      // FedEx refused the token itself: renew it once per run, never on any other failure.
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
    if (result === undefined) {
      return null;
    }
    // An unknown number comes back as a result that only carries an error.
    return isObject(result["error"]) && !isObject(result["latestStatusDetail"]) ? null : result;
  }
}
