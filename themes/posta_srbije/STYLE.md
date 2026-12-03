# Pošta Srbije: style brief

Looked at https://www.posta.rs/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/posta_srbije.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Dense, old-school public-service portal in Cyrillic: a thin light top bar (Становништво / Привреда tabs, info links, LAT/ENG), a deep navy header band with the yellow italic 'ПОШТА СРБИЈЕ' wordmark and white icon links (Алати, Локације, Претрага, social icons), a lighter blue mega-menu strip, then a wide slider area (its image did not load, leaving light grey `#f5f5f5`) beside a dark grey 'АЛАТИ' tools column with a tracking form and a yellow 'Пратите' button. Below, four white news cards with grey caption headers and navy link text, then a row of navy and yellow service tiles. Navy, yellow and grey; no cookie banner.

## 2. Colour roles

- Brand navy `#0c4076`: header band (66px), link and title text (most coloured text on the page), chat button.
- Lighter blue `#3f6893`: mega-menu strip and the highlighted 'Приговори корисника' box.
- Post yellow `#fbba00`: logo (SVG fill), the 'Пратите' button (navy label), half of the service tiles.
- Greys: tools column `#555555` with a `#222222` input, card captions `#dddddd`, page sections `#f5f5f5`, tab pill `#ececec`.
- Text: body `#333333`, dates `#8c8c8c`, white on navy and grey.

## 3. Typography

- Family: 'Open Sans' webfont with Helvetica/Arial fallback.
- h1 36px / 39.6px weight 600 (hidden behind the logo image); card titles 16–18px weight 600 navy; body 14px / 22.4px; header icon labels 13px; tools heading uppercase with wide letter-spacing.
- Sentence case, uppercase for card captions and the tools title.

## 4. Shape and spacing

- Radius 4px on buttons, tabs and inputs; cards square with a soft drop shadow; tiles square.
- Top bar 40px, navy header 66px, menu strip 28px; content 1140px wide (230–1370px); the tools column is pinned to the right edge.
- High density, portal style.

## 5. Components

- Top bar with audience tabs (active one on grey `#ececec`), info links and script switch LAT/ENG.
- Navy header: logo, highlighted complaints box, icon links, social icons.
- Tools column: tracking (service select, number field, yellow button), postcode finder, price calculator.
- News cards: grey caption bar, date in grey, navy link titles.
- Service tiles in navy and yellow with line icons; round navy chat button.

## 6. Imagery and icons

Documentary photography of postal workers (a postman with a yellow bike over a canyon); white and yellow line icons; the yellow winged wordmark.

## 7. Theme mapping

- `accent` = Pošta Srbije navy `#0c4076` with white labels (about 10:1), the header and link colour.
- Second colour: post yellow `#fbba00` for the glow and reached route.
- `bg`/panels white, `text` `#333333`, muted `#666666`.
- Dark variant: navy-black `#0d1520` / `#18222f` panels; accent the site's lighter blue `#3f6893` so it shows on the dark page.
- Radius 4px; Open Sans stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#666666` (5.7:1) | `#0c4076` / `#ffffff` (10.4:1) | `#092e56` (13.7:1) | `#092e56` (13.7:1) |
| dark | `#0d1520` | `#18222f` | `#f3f5f6` (15.0:1) | `#a0a4a9` (6.6:1) | `#3f6893` / `#ffffff` (5.8:1) | `#5e8cbb` (4.7:1) | `#5f8cba` (4.7:1) |

Changed from the draft: light `bg` `#f7f9fc` → `#ffffff`; light `accent` `#00468c` → `#0c4076`; light `text` `#111a22` → `#333333`; dark `bg` `#0d141c` → `#0d1520`; dark `accent` `#00468c` → `#3f6893`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", Helvetica, Arial, sans-serif`; `radius` `0px` → `4px`.
Contrast adjustments: dark accent-hover #4877a8 -> #5e8cbb (4.5:1 as text on page and panel).

Still to judge by eye: yellow is as present as navy on the site but only used for glow and route here; whether the dark accent should be the lighter blue or the yellow; the slider picture did not load in the screenshot; the dark variant, which the site does not have.
