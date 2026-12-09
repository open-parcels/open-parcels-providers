/**
 * Deutsche Post's status texts, German and English.
 *
 * `DEUTSCHE_POST_STATUS` is written in the shape of open-parcels-rules' status tables
 * (`schema/status.schema.json`: entries tried in order, `text` a regex searched in the event text,
 * and `tests`), so it can move into the shared rules' `dhl_deutsche_post` table later.
 * Dates, places and transport numbers inside the sentences vary, so entries match fragments.
 */
import type { ParcelStatus } from "../../provider/api.js";

interface TextEntry {
  readonly match: { readonly text: string; readonly flags: readonly ["i"] };
  readonly status: ParcelStatus;
}

interface StatusTest {
  readonly input: { readonly text: string };
  readonly status: ParcelStatus | null;
}

interface StatusTable {
  readonly carrier: string;
  readonly entries: readonly TextEntry[];
  readonly tests: readonly StatusTest[];
}

const entry = (text: string, status: ParcelStatus): TextEntry => ({
  match: { text, flags: ["i"] },
  status,
});

export const DEUTSCHE_POST_STATUS: StatusTable = {
  carrier: "dhl_deutsche_post",
  entries: [
    // Returns first: their sentences also say "zugestellt" / "delivered".
    entry(
      "zurückgesandt und dem absender .{0,40}zugestellt|returned (?:and delivered )?to (?:the )?sender",
      "returning",
    ),
    entry(
      "an den absender zurückgesandt|wird .{0,30}zurückgesandt|(?:being|will be) returned to (?:the )?sender",
      "returning",
    ),
    entry(
      "weder dem empfänger noch dem absender|neither to the recipient nor to the sender",
      "problem",
    ),
    // Collected by the recipient: delivered.
    entry(
      "aus der packstation abgeholt|über das postfach ausgeliefert|collected from the packstation|delivered (?:via|through) the po box",
      "delivered",
    ),
    entry(
      "zur abholung|liegt .{0,80}bereit|ready for (?:pick-?up|collection)|available for collection",
      "at_pickup_point",
    ),
    entry(
      "konnte nicht zugestellt werden|zustellung wurde verschoben|could not be delivered|delivery (?:was|has been) postponed",
      "problem",
    ),
    entry(
      "empfang der sendung wurde .{0,40}bestätigt|wurde zugestellt|receipt .{0,40}confirmed|(?:has been|was) delivered",
      "delivered",
    ),
    entry(
      "in der zustellung|in die zustellung|being delivered|out for delivery",
      "out_for_delivery",
    ),
    // Rückschein events follow the delivery; they say nothing new about the letter.
    entry("rückschein|return receipt", "delivered"),
    entry("eingeliefert|(?:has been|was) posted|handed in|accepted", "registered"),
    entry(
      "briefzentrum|logistikzentrum|zielregion|zielland|nachgesandt|transportbehälter|gebucht|gestartet|gelandet|angekommen|weiterleitung|letter cent(?:re|er)|logistics cent(?:re|er)|destination (?:region|country)|forwarded|container|booked|departed|landed|arrived",
      "in_transit",
    ),
  ],
  tests: [
    { input: { text: "Die Sendung wurde eingeliefert." }, status: "registered" },
    { input: { text: "The item was posted." }, status: "registered" },
    {
      input: { text: "Die Sendung wurde im Briefzentrum bearbeitet. (Einschreiben)" },
      status: "in_transit",
    },
    {
      input: {
        text: "Ihre Sendung wurde am 02.12.2026 in unserem Logistikzentrum bearbeitet und hat die Zielregion erreicht.",
      },
      status: "in_transit",
    },
    {
      input: {
        text: "Ihre Sendung wurde am 02.12.2026 in unserem Logistikzentrum bearbeitet und geht am 02.12.2026 in die Zustellung.",
      },
      status: "out_for_delivery",
    },
    { input: { text: "Die Sendung befindet sich in der Zustellung." }, status: "out_for_delivery" },
    { input: { text: "The item is being delivered." }, status: "out_for_delivery" },
    { input: { text: "Die Sendung wurde zugestellt." }, status: "delivered" },
    { input: { text: "The item has been delivered." }, status: "delivered" },
    {
      input: { text: "Der Empfang der Sendung wurde vom Kunden am 03.12.2026 bestätigt" },
      status: "delivered",
    },
    {
      input: { text: "Die Sendung wurde am 03.12.2026 über das Postfach ausgeliefert." },
      status: "delivered",
    },
    {
      input: {
        text: "Der Empfänger wurde benachrichtigt. Die Sendung liegt zur Abholung in der zuständigen Filiale bereit.",
      },
      status: "at_pickup_point",
    },
    {
      input: {
        text: "Die Sendung wurde in die Packstation eingelegt und liegt zur Abholung bereit.",
      },
      status: "at_pickup_point",
    },
    { input: { text: "Die Zustellung wurde verschoben." }, status: "problem" },
    {
      input: {
        text: "Die Sendung konnte nicht zugestellt werden und wird an den Absender zurückgesandt.",
      },
      status: "returning",
    },
    {
      input: { text: "Die Sendung wurde zurückgesandt und dem Absender am 09.12.2026 zugestellt." },
      status: "returning",
    },
    {
      input: { text: "Ein Rückschein wurde erstellt und in den Versand gegeben." },
      status: "delivered",
    },
    {
      input: {
        text: "Die Sendung wurde im internationalen Logistikzentrum zur Weiterbeförderung in das Zielland übergeben.",
      },
      status: "in_transit",
    },
    { input: { text: "Die Sendung ist mit dem Flug LH 0000 gestartet." }, status: "in_transit" },
    { input: { text: "Sendung wurde gewogen" }, status: null },
  ],
};

const COMPILED = DEUTSCHE_POST_STATUS.entries.map((item) => ({
  pattern: new RegExp(item.match.text, item.match.flags.join("")),
  status: item.status,
}));

/** The status a Deutsche Post event text says, or null when no entry knows it. */
export function textStatus(text: string): ParcelStatus | null {
  const folded = text.replace(/\s+/g, " ").trim();
  return COMPILED.find((item) => item.pattern.test(folded))?.status ?? null;
}
