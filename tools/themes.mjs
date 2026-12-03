/**
 * Builds the carrier themes from `themes/brand.json` (each carrier's colours and shapes, read off its
 * website; see the STYLE.md beside each theme): the page's tint in both variants, and `theme.css`.
 * Every text colour is moved until it is readable (WCAG AA, as the server checks).
 * Usage: node tools/themes.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../themes/", import.meta.url);
const brand = JSON.parse(readFileSync(new URL("brand.json", root), "utf8"));

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, share) => hex(rgb(a).map((v, i) => v * (1 - share) + rgb(b)[i] * share));
const rgba = (colour, alpha) => `rgba(${rgb(colour).join(", ")}, ${alpha})`;
const luminance = (colour) =>
  rgb(colour)
    .map((v) => v / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};
/** `colour`, moved towards `end` until it reads on all of `grounds`. */
function readable(colour, grounds, end, minimum = 4.6) {
  let result = colour;
  for (let share = 0; share <= 1; share += 0.04) {
    result = mix(colour, end, share);
    if (grounds.every((ground) => contrast(result, ground) >= minimum)) return result;
  }
  return result;
}

const TEXTS = ["text", "text-soft", "muted", "accent-hover", "danger", "ok", "warn", "yellow", "info", "purple", "violet", "rose"];

function variant(tokens, look, dark) {
  const end = dark ? "#ffffff" : "#000000";
  const bg = dark ? mix("#0b0b0f", look.tint, 0.16) : mix("#ffffff", look.tint, 0.13);
  const panel = dark ? mix("#17171d", look.tint, 0.2) : "#ffffff";
  const next = { ...tokens, bg, "panel-solid": panel, panel: rgba(panel, 0.94) };
  next["glow-1"] = rgba(look.header, dark ? 0.22 : 0.2);
  next["glow-2"] = rgba(look.second, dark ? 0.18 : 0.14);
  for (const name of TEXTS) next[name] = readable(tokens[name], [bg, panel], end);
  next.focus = readable(tokens.focus, [bg, panel], end, 3.2);
  next["map-route"] = look.second;
  next["map-route-reached"] = look.header;
  return next;
}

const FONTS = {
  grotesk: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  rounded: 'Nunito, "Varela Round", "Arial Rounded MT Bold", ui-rounded, sans-serif',
  condensed: '"Roboto Condensed", "Arial Narrow", "Liberation Sans Narrow", sans-serif',
  humanist: '"Open Sans", "Segoe UI", Verdana, sans-serif',
  geometric: 'Montserrat, "Century Gothic", Futura, "Trebuchet MS", sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
};

const NAV = {
  pill: "",
  underline: `.nav { background: none; border-color: transparent; }
.nav-item { border-radius: 0; }
.nav-item.active { background: none; border-color: transparent; box-shadow: inset 0 -3px 0 var(--header-text); }`,
  block: `.nav { padding: 0; background: none; border-color: transparent; }
.nav-item { padding-block: 12px; border-radius: 0; }
.nav-item.active { background: var(--header-text); border-color: transparent; color: var(--header); }`,
  tabs: `.topbar { padding-bottom: 0; }
.nav { align-self: flex-end; padding: 0; background: none; border: none; }
.nav-item { padding-block: 11px; border-radius: 10px 10px 0 0; }
.nav-item.active { background: var(--bg); border-color: transparent; color: var(--page-text); }`,
};

const CARDS = {
  shadow: "border-color: transparent; box-shadow: var(--shadow-raised);",
  outline: "border: 2px solid var(--panel-border); box-shadow: none;",
  flat: "border-color: transparent; box-shadow: none;",
  topline: "border-top: 4px solid var(--second); box-shadow: none;",
  sideline: "border-inline-start: 6px solid var(--second); box-shadow: none;",
};

const RADIUS = { square: "0", soft: "6px", round: "12px", pill: "999px" };

const HEADINGS = {
  normal: "font-weight: 600;",
  upper: "font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;",
  heavy: "font-weight: 850; letter-spacing: -0.01em;",
  light: "font-weight: 400;",
};

function band(look) {
  const far = mix(look.header, look.second, 0.4);
  if (look.band === "gradient" && contrast(look.header_text, far) >= 4.5) {
    return `background: linear-gradient(100deg, var(--header) 35%, ${far});`;
  }
  const line = { split: 12, stripe: 5 }[look.band];
  return `background: var(--header);${line ? ` border-bottom: ${line}px solid var(--second);` : ""}`;
}

/** `--page-*` keep the page's own colours for the lists that open out of the header. */
const css = (name, look) => `/* ${name}. Built by tools/themes.mjs from themes/brand.json. */
:root {
  --header: ${look.header};
  --header-text: ${look.header_text};
  --second: ${look.second};
  --page-text: var(--text);
  --page-muted: var(--muted);
  --page-tint: var(--tint);
  --page-border: var(--panel-border);
}

.topbar {
  ${band(look)}
  margin-bottom: var(--space);
  color: var(--header-text);
  --text: var(--header-text);
  --muted: var(--header-text);
  --ok: var(--header-text);
  --warn: var(--header-text);
  --focus: var(--header-text);
  --accent-hover: var(--header-text);
  --tint: color-mix(in srgb, var(--header-text) 9%, transparent);
  --field: color-mix(in srgb, var(--header-text) 9%, transparent);
  --panel-border: color-mix(in srgb, var(--header-text) 28%, transparent);
  --accent-soft: color-mix(in srgb, var(--header-text) 18%, transparent);
  --accent-line: color-mix(in srgb, var(--header-text) 45%, transparent);
}

.topbar :is(.nav-menu-list, .header-menu-list, option) {
  background: var(--panel-solid);
  color: var(--page-text);
  --text: var(--page-text);
  --muted: var(--page-muted);
  --tint: var(--page-tint);
  --panel-border: var(--page-border);
}

.topbar .badge {
  background: var(--tint);
  border-color: var(--panel-border);
  color: var(--header-text);
}

.brand {
  background: none;
  -webkit-text-fill-color: currentcolor;
  color: var(--header-text);
}

${NAV[look.nav]}

:is(.card, .glass-panel, .page-header) {
  backdrop-filter: none;
  ${CARDS[look.cards]}
}

.page-header {
  border-bottom: 3px solid var(--second);
}

:is(h1, h2) {
  ${HEADINGS[look.headings]}
}

:is(.button, .badge, .segmented, .segmented label, .language-button, select, input[type="search"]) {
  border-radius: ${RADIUS[look.buttons]};
}
`;

for (const [id, look] of Object.entries(brand)) {
  const folder = new URL(`${id}/`, root);
  const file = new URL("open-parcels-theme.json", folder);
  const theme = JSON.parse(readFileSync(file, "utf8"));
  theme.description = `After ${theme.name}'s own look, in a light and a dark variant.`;
  for (const mode of ["light", "dark"]) {
    theme.variants[mode].tokens = variant(theme.variants[mode].tokens, look, mode === "dark");
  }
  // The carrier's own typeface where it is installed, then one of its kind.
  const own = theme.font.split(",")[0].trim();
  theme.font = FONTS[look.font].includes(own) ? FONTS[look.font] : `${own}, ${FONTS[look.font]}`;
  theme.radius = { square: "2px", soft: "8px", round: "14px", pill: "18px" }[look.buttons];
  theme.css = "theme.css";
  writeFileSync(file, `${JSON.stringify(theme, null, 2)}\n`);
  writeFileSync(new URL("theme.css", folder), css(theme.name, look).replaceAll(/\n{3,}/g, "\n\n"));
}
console.log(`${Object.keys(brand).length} themes`);
