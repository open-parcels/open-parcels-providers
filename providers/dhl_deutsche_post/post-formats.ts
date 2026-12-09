/**
 * The numbers this provider looks up on deutschepost.de's letter tracking instead of DHL's back
 * ends: German S10 letters (service letters R, L, U, V, N) and Matrixcodes. The shared rules give
 * every one of them to `dhl_deutsche_post`; which back end answers is this provider's choice, so
 * the routing lives here. Written in the shape of open-parcels-rules' tracking-number files; only
 * the two checks it needs (an S10 check digit, none) are implemented here.
 */

interface FormatEntry {
  readonly name: string;
  readonly id: string;
  readonly description: string;
  /** Joined, the parts are the whole pattern; named groups as in the rules. */
  readonly regex: readonly string[];
  readonly validation: {
    readonly checksum?: { readonly name: "s10" };
  };
  readonly tracking_url: string;
  readonly test_numbers: { readonly valid: readonly string[]; readonly invalid: readonly string[] };
}

interface FormatFile {
  readonly name: string;
  readonly courier_code: string;
  readonly tracking_numbers: readonly FormatEntry[];
}

const TRACKING_URL =
  "https://www.deutschepost.de/de/s/sendungsverfolgung/verfolgen.html?piececode=%s";

export const DEUTSCHE_POST_FORMATS: FormatFile = {
  name: "Deutsche Post",
  courier_code: "dhl_deutsche_post",
  tracking_numbers: [
    {
      name: "Deutsche Post letter (S10)",
      id: "deutsche_post_s10",
      description:
        "UPU S10 number of a letter posted in Germany: two letters, eight digits, a check digit and DE. " +
        "R: Einschreiben (registered letter, also with Rückschein), L: Warenpost International " +
        "Premium and other tracked letters, U: Warenpost International Economy, V: insured letter " +
        "(Wert), N: Nachnahme. C and E (parcels, EMS) are DHL's.",
      regex: [
        "\\s*(?<ServiceType>[LNRUV]\\s*[A-Z]\\s*)(?<SerialNumber>([0-9]\\s*){8})",
        "(?<CheckDigit>[0-9]\\s*)(?<CountryCode>D\\s*E)",
      ],
      validation: { checksum: { name: "s10" } },
      tracking_url: TRACKING_URL,
      test_numbers: {
        valid: ["RR123456785DE", "rr 12 345 678 5 de", "LE000000005DE", "UF000000005DE"],
        invalid: ["RR123456784DE", "CQ123456785DE", "RR123456785AT", "RR12345678DE"],
      },
    },
    {
      name: "Deutsche Post Matrixcode",
      id: "deutsche_post_matrixcode",
      description:
        "20-character code of a letter franked with a Matrixcode stamp, an Internetmarke or a " +
        "Prio label: a letter A to F, then 19 hexadecimal characters. Only basic tracking, " +
        "without a delivery scan. Starting with a letter, it never collides with a 20-digit NVE.",
      regex: ["\\s*(?<SerialNumber>[A-F]([0-9A-F]\\s*){19})"],
      validation: {},
      tracking_url: TRACKING_URL,
      test_numbers: {
        valid: ["A0012345D60000123CEC", "F10119D695001234AF5A"],
        invalid: ["00340434123456789012", "G0012345D60000123CEC", "A0012345D60000123CE"],
      },
    },
  ],
};

/** The weights of the S10 check digit over the eight serial digits. */
const S10_WEIGHTS = [8, 6, 4, 2, 3, 5, 9, 7] as const;

/** The S10 check digit of eight serial digits. */
export function s10CheckDigit(serial: string): number {
  let sum = 0;
  for (const [index, weight] of S10_WEIGHTS.entries()) {
    sum += Number(serial[index]) * weight;
  }
  const rest = 11 - (sum % 11);
  return rest === 10 ? 0 : rest === 11 ? 5 : rest;
}

interface Compiled {
  readonly entry: FormatEntry;
  readonly pattern: RegExp;
}

const COMPILED: readonly Compiled[] = DEUTSCHE_POST_FORMATS.tracking_numbers.map((entry) => ({
  entry,
  pattern: new RegExp(`^${entry.regex.join("")}$`, "i"),
}));

/** A code's form as sent: no whitespace, upper case. */
export function normalizeCode(code: string): string {
  return code.replace(/\s+/g, "").toUpperCase();
}

/** The id of the format `code` has, check digit included, or null. */
export function formatOf(code: string): string | null {
  const compact = normalizeCode(code);
  for (const { entry, pattern } of COMPILED) {
    const found = pattern.exec(compact);
    if (found === null) {
      continue;
    }
    if (entry.validation.checksum?.name === "s10") {
      const serial = found.groups?.["SerialNumber"] ?? "";
      if (s10CheckDigit(serial) !== Number(found.groups?.["CheckDigit"])) {
        continue;
      }
    }
    return entry.id;
  }
  return null;
}

/** Whether Deutsche Post's tracking could know `code`. */
export function isDeutschePostCode(code: string): boolean {
  return formatOf(code) !== null;
}
