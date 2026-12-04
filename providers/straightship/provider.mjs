// Built by tools/build-bundles.mjs from this folder's sources; do not edit.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// providers/straightship/index.ts
var straightship_exports = {};
__export(straightship_exports, {
  straightship: () => straightship
});
import { z } from "zod";
import {
  carrierPattern,
  defineCarrier,
  TransientError
} from "open-parcels/provider";

// providers/straightship/parse.ts
import {
  own,
  ruleStatus,
  cleanText as cleanText2,
  snapshot,
  UnexpectedResponseError,
  rulesTrackingUrl
} from "open-parcels/provider";

// providers/straightship/html.ts
import { cleanText, walkHtml } from "open-parcels/provider";
function closeCell(scan) {
  if (scan.cell !== null && scan.row !== null) {
    scan.row.push({ header: scan.cell.header, text: cleanText(scan.cell.parts.join("")) });
  }
  scan.cell = null;
}
function closeRow(scan) {
  closeCell(scan);
  const table = scan.page.tables.at(-1);
  if (scan.row !== null && table !== void 0) {
    table.push(scan.row);
  }
  scan.row = null;
}
function addText(scan, value) {
  scan.cell?.parts.push(value);
  scan.paragraph?.push(value);
}
function openTag(scan, tag) {
  if (tag === "table") {
    scan.depth += 1;
    scan.page.tables.push([]);
  } else if (tag === "tr" && scan.depth > 0) {
    closeRow(scan);
    scan.row = [];
  } else if ((tag === "td" || tag === "th") && scan.row !== null) {
    closeCell(scan);
    scan.cell = { header: tag === "th", parts: [] };
  } else if (tag === "p") {
    scan.paragraph = [];
  } else if (tag === "br") {
    addText(scan, " ");
  }
}
function closeTag(scan, tag) {
  if (tag === "td" || tag === "th") {
    closeCell(scan);
  } else if (tag === "tr") {
    closeRow(scan);
  } else if (tag === "table" && scan.depth > 0) {
    closeRow(scan);
    scan.depth -= 1;
  } else if (tag === "p" && scan.paragraph !== null) {
    scan.page.paragraphs.push(cleanText(scan.paragraph.join("")));
    scan.paragraph = null;
  }
}
function readPage(html) {
  const scan = {
    page: { tables: [], paragraphs: [] },
    depth: 0,
    row: null,
    cell: null,
    paragraph: null
  };
  walkHtml(html, {
    start: (tag) => {
      openTag(scan, tag);
    },
    end: (tag) => {
      closeTag(scan, tag);
    },
    data: (data) => {
      addText(scan, data);
    }
  });
  closeRow(scan);
  return scan.page;
}

// providers/straightship/parse.ts
var CARRIER_ID = "straightship";
function normalise(sentence) {
  return cleanText2(sentence).replace(/\s*\([^()]*,\s*[A-Za-z]{2}\)\s*$/, "").replace(/(please e-mail ).+?( to make arrangement)/, "$1<address>$2");
}
function mapSentence(sentence) {
  return sentence === null || sentence === "" ? null : ruleStatus(CARRIER_ID, normalise(sentence));
}
function utcTime(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(cleanText2(value));
  return match === null ? null : `${match.slice(1, 4).join("-")}T${match.slice(4, 7).join(":")}.000Z`;
}
var LABELS = {
  "tracking id": "trackingId",
  "package status": "packageStatus"
};
function summary(tables) {
  const found = /* @__PURE__ */ new Map();
  for (const rows of tables) {
    rows.forEach((row, index) => {
      row.forEach((cell, position) => {
        const key = cell.header ? own(LABELS, cell.text.toLowerCase()) : void 0;
        if (key === void 0 || found.has(key)) {
          return;
        }
        const next = row[position + 1];
        const below = rows[index + 1]?.[position];
        const value = next !== void 0 && !next.header ? next : below;
        if (value !== void 0 && !value.header) {
          found.set(key, value.text);
        }
      });
    });
  }
  return found;
}
function history(tables) {
  for (const rows of tables) {
    const header = (rows[0] ?? []).filter((cell) => cell.header).map((cell) => cell.text.toLowerCase());
    if (header.join("|") !== "timestamp|status|city") {
      continue;
    }
    return rows.slice(1).flatMap((row) => {
      const cells = row.filter((cell) => !cell.header).map((cell) => cell.text);
      return cells.length >= 2 ? [{ when: cells[0] ?? "", sentence: cells[1] ?? "" }] : [];
    });
  }
  return null;
}
function pageSnapshot(html, barcode, report) {
  const page = readPage(html);
  const facts = summary(page.tables);
  const rows = history(page.tables);
  const trackingId = facts.get("trackingId");
  const packageStatus = facts.get("packageStatus");
  if (trackingId === void 0 || packageStatus === void 0) {
    if (html.includes("No results found!")) {
      return null;
    }
    throw new UnexpectedResponseError("Straightship reply has no summary table.");
  }
  if (rows === null) {
    throw new UnexpectedResponseError("Straightship reply has no history table.");
  }
  if (trackingId.toUpperCase() !== barcode.toUpperCase()) {
    throw new UnexpectedResponseError("Straightship answered for a different tracking id.");
  }
  const events = [];
  for (const row of rows) {
    const at = utcTime(row.when);
    if (at !== null && row.sentence !== "") {
      events.push({
        at,
        status: mapSentence(row.sentence),
        rawStatus: normalise(row.sentence),
        location: null
      });
    }
  }
  events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  let status = mapSentence(packageStatus);
  if (status === null && packageStatus !== "") {
    report(normalise(packageStatus).slice(0, 60));
    status = events.find((event) => event.status !== null)?.status ?? null;
  }
  const delivered = status === "delivered";
  return snapshot({
    carrier: CARRIER_ID,
    trackingNumber: barcode,
    status,
    rawStatus: packageStatus === "" ? null : normalise(packageStatus),
    deliveredAt: delivered ? events.find((event) => event.status === "delivered")?.at ?? null : null,
    url: rulesTrackingUrl(CARRIER_ID, barcode.toUpperCase()),
    history: events,
    raw: { packageStatus, history: rows }
  });
}

// providers/straightship/index.ts
var HOST = "straightship.com";
var CODE_PATTERN = carrierPattern("straightship");
var configSchema = z.looseObject({});
var secretSchema = z.null();
async function track(context, barcodes) {
  const snapshots = [];
  const report = (text) => {
    context.reportUnknown("status_text", text);
  };
  for (const barcode of barcodes) {
    if (!CODE_PATTERN.test(barcode)) {
      continue;
    }
    const code = encodeURIComponent(barcode.toUpperCase());
    const response = await context.http.request(
      new URL(`https://${HOST}/track-your-shipment/tracking-id/${code}/`),
      { headers: { accept: "text/html" }, maxBytes: 2e6 }
    );
    if (response.status !== 200) {
      throw new TransientError(`Straightship answered HTTP ${response.status}.`);
    }
    const parcel = pageSnapshot(response.body, barcode, report);
    if (parcel !== null) {
      snapshots.push(parcel);
    }
  }
  return { snapshots, complete: true };
}
var straightship = defineCarrier({
  id: CARRIER_ID,
  configSchema,
  secretSchema,
  signIn: { type: "none" },
  http: {
    limits: {
      [HOST]: { intervalMs: 1e4, burst: 1 },
      "*": { intervalMs: 1e4, burst: 1 }
    }
  },
  track
});

// straightship.entry.ts
var values = Object.values(straightship_exports);
var objects = values.filter((value) => typeof value === "object" && value !== null);
var functions = values.filter((value) => typeof value === "function");
if (objects.length > 1 || objects.length === 0 && functions.length !== 1) {
  throw new Error("providers/straightship/index.ts must export one provider");
}
var straightship_entry_default = objects.length === 1 ? objects[0] : functions[0]();
export {
  straightship_entry_default as default
};
