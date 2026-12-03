# DPD: style brief

Looked at https://www.dpd.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/dpd.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

DPD group's international landing page: minimal, airy, light. A slim white header (red cube + grey "dpd" wordmark left, red-accented search and burger icons right) with a hairline under it, a huge thin red "Welcome to DPD" headline in an extra-light rounded sans with small grey copy, a cut-out photo of a white DPD van with the red cube, and a grey world map with DPD countries in red. Lots of white; red is the only colour. The screenshot is dimmed by the cookie consent overlay.

## 2. Colour roles

- Brand/primary: DPD red `#dc0032`: logo cube, H1, buttons (Reject all / Accept all), links, countries on the map (~1–3%).
- Secondary: DPD warm dark grey `#414042` for all text, wordmark and icons.
- Backgrounds: white `#ffffff` (~70% of the screen); light greys on the map `#d9d9d9`-ish; hairline divider `#e0e0e0`-ish.
- Text: body `#414042`; white on red buttons.
- Links: `#414042` underlined, or red inside text.
- Bootstrap defaults (`#007bff`, etc.) are present in the CSS but not used visibly.

## 3. Typography

- Family: Pluto Sans (DPD's corporate face; ExtraLight, Light and Regular cuts loaded). Stack: `"Pluto Sans", PlutoSansLight, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- H1 40px ExtraLight in red (line-height 37px); h2 24px/30px ExtraLight; h3 18px Light; body 13px/19.5px Light; buttons ~15px Light.
- Sentence case; very light weights are the signature.

## 4. Shape and spacing

- Buttons 4px radius, solid red, ~200×44px; inputs square; no shadows except the dialog.
- Header 65px white with a 1px bottom line, content width ~1160px (238–1400px). Very airy, low density.

## 5. Components

- Header: logo, search (black with red handle) and burger icons only.
- Hero: headline + short paragraph left, van photo right.
- Country finder: world map with red DPD markets, region lists (Africa, Asia…).
- Cookie dialog: white with two red buttons and grey text links.

## 6. Imagery and icons

Cut-out vehicle photography, the red 3D cube mark, flat grey/red world map, thin line icons.

## 7. Theme mapping

- `accent` = DPD red `#dc0032` with white labels (about 5.3:1).
- `bg`/panels white, `text` `#414042`, muted `#66656a`.
- Second colour: DPD grey `#414042` for the glow and reached route.
- Dark variant: warm near-black `#151416`, panels `#222124`, same red.
- Radius 4px from the buttons; Pluto Sans stack (falls back to Segoe UI/Helvetica).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#414042` (10.3:1) | `#66656a` (5.8:1) | `#dc0032` / `#ffffff` (5.1:1) | `#b8002a` (6.8:1) |
| dark | `#151416` | `#222124` | `#f6f3f4` (16.7:1) | `#a5a3a4` (6.4:1) | `#dc0032` / `#ffffff` (5.1:1) | `#ff2456` (4.3:1) |

Changed from the draft: light `bg` `#fef7f9` → `#ffffff`; light `text` `#221115` → `#414042`; dark `bg` `#1c0d11` → `#151416`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Pluto Sans", PlutoSansLight, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the site's extra-light type will look heavier in the fallback fonts; the dark variant.
