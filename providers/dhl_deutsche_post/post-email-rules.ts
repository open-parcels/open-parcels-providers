import type { EmailRuleDefinition } from "../../provider/api.js";

/**
 * Deutsche Post's emails (format: open-parcels-rules `schema/mail-rule.schema.json`), next to
 * DHL's in `email-rules.ts`. Deutsche Post also sends DHL's handover notices; either number is
 * this provider's, and it routes each to DHL's or Deutsche Post's tracking itself. Each rule's
 * `tests` run against the fixtures in `server/test/fixtures/email/`.
 */
export const DEUTSCHE_POST_EMAIL_RULES: readonly EmailRuleDefinition[] = [
  {
    id: "parcel-deutsche-post",
    name: "Deutsche Post notifications",
    kind: "parcel",
    senders: { domains: ["deutschepost.de"] },
    carrier: "dhl_deutsche_post",
    extractors: ["detect_tracking_numbers"],
    extract: {
      tracking_url: [
        {
          pattern:
            '(?<tracking_url>https://(?:www\\.|nolp\\.)?(?:deutschepost\\.de|dhl\\.de)/[^\\s"<>]+)',
          in: ["text", "html"],
        },
      ],
    },
    status_keywords: [
      {
        status: "returning",
        patterns: [
          "zurück an den absender|an den absender zurückgesandt|returned to (?:the )?sender",
        ],
      },
      {
        status: "at_pickup_point",
        patterns: ["zur abholung|ready for (?:pick-?up|collection)"],
      },
      {
        status: "problem",
        patterns: ["nicht zugestellt werden|could not be delivered"],
      },
      {
        status: "delivered",
        patterns: ["wurden? zugestellt|ha(?:s|ve) been delivered"],
      },
      {
        status: "registered",
        patterns: ["an dhl übergeben|eingeliefert|handed over to dhl|has been posted"],
      },
    ],
    require: ["tracking_number"],
    tests: [
      {
        fixture: "deutsche-post-handover.eml",
        time_zone: "Europe/Berlin",
        expect: [
          {
            ruleId: "parcel-deutsche-post",
            kind: "parcel",
            carrier: "dhl_deutsche_post",
            trackingNumbers: ["00340434123456789012"],
            orderNumbers: [],
            status: "registered",
            trackingUrl:
              "https://nolp.dhl.de/nextt-online-public/set_identcodes.do?lang=de&idc=00340434123456789012&cid=vlsmail",
          },
        ],
      },
      {
        fixture: "deutsche-post-einschreiben.eml",
        time_zone: "Europe/Berlin",
        expect: [
          {
            ruleId: "parcel-deutsche-post",
            kind: "parcel",
            carrier: "dhl_deutsche_post",
            trackingNumbers: ["RR123456785DE"],
            orderNumbers: [],
            status: "registered",
            trackingUrl:
              "https://www.deutschepost.de/de/s/sendungsverfolgung/verfolgen.html?piececode=RR123456785DE",
          },
        ],
      },
    ],
  },
];
