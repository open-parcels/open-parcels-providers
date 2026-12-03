# USPS: style brief

Looked at https://www.usps.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/usps.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

The familiar USPS portal: a white utility row with small icons (English, Locations, Support, Informed Delivery, Register / Sign In), the blue eagle 'USPS.COM' logo, a grey nav bar with bold blue items (Send, Receive, Shop, Business, International, Help) and a dark-blue slanted 'Quick Tools' tab with a red edge; a holiday photo banner (Priority Mail boxes, wrapping paper) with a slanted solid-blue text panel 'Holiday Supplies' and a white outlined 'Order Now' button; a light grey band with 'Search or Track Packages' and three blue icon promos (Click-N-Ship, Stamps & Supplies, Informed Delivery); then a deep-blue 'Ship-By Dates' band with large white dates and a round red arrow button. A blue 'Feedback' tab sits on the right edge. No cookie banner.

## 2. Colour roles

- USPS blue `#004b87`: logo, nav text, headings, the hero panel and Ship-By band, Quick Tools tab (~45% of the first screen, and most of the text).
- Greys: nav bar `#e9ecef`, bands `#f7f7f7` / `#ededed`, dividers `#d8d8d8`.
- Red: a thin edge on the Quick Tools tab and the round arrow button (from images/pseudo-elements, seen in the screenshot only, no computed value).
- Text: `#202020`/black for body, grey `#575757`, link blue `#005ea2` underlined; white on blue.

## 3. Typography

- Family: 'Inter' webfont. Stack: `Inter, "Segoe UI", Helvetica, Arial, sans-serif`.
- Hero title ~32px bold white; section title 'Search or Track Packages' ~32px bold black; promo titles 18px bold blue; nav 14px weight 700; utility row 10px; body ~16px.
- Title case in nav and promos.

## 4. Shape and spacing

- Mostly square; input 5px radius; outlined buttons 2–4px; the hero panel and Quick Tools tab use slanted (parallelogram) edges.
- Utility row 36px, nav bar 42px; content 1140px (230–1370px) with full-bleed bands.
- Medium-high density.

## 5. Components

- Utility row with icon links; logo; grey nav with the dark Quick Tools tab and search.
- Hero banner with slanted blue panel and outlined white button.
- Tracking search field with a magnifier-box icon; three icon promos with dividers.
- Ship-By band with big dates; Feedback side tab.

## 6. Imagery and icons

Product photography of USPS boxes; flat blue pictograms (printer, stamp, running mail carrier); the eagle logo.

## 7. Theme mapping

- `accent` = USPS blue `#004b87` with white labels (about 9.6:1).
- Second colour: the underlined link blue `#005ea2` for the glow and reached route (the red could not be read from CSS).
- `bg`/panels white, `text` `#202020`, muted `#575757`.
- Dark variant: navy `#0a1421` with `#142235` panels; accent lightened to `#336fa8` so it shows on the dark page.
- Radius 5px; Inter stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#202020` (16.3:1) | `#575757` (7.2:1) | `#004b87` / `#ffffff` (8.9:1) | `#003763` (12.2:1) | `#003763` (12.2:1) |
| dark | `#0a1421` | `#142235` | `#f7f7f7` (15.5:1) | `#a2a5aa` (6.7:1) | `#336fa8` / `#ffffff` (5.3:1) | `#4a8bc8` (4.6:1) | `#5793cc` (5.1:1) |

Changed from the draft: light `bg` `#f7fafb` → `#ffffff`; light `text` `#111a22` → `#202020`; dark `bg` `#0d151c` → `#0a1421`; dark `accent` `#004b87` → `#336fa8`; dark `text` `#f3f5f6` → `#f7f7f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Inter, "Segoe UI", Helvetica, Arial, sans-serif`; `radius` `0px` → `5px`.
Contrast adjustments: dark accent-hover #3879b7 -> #4a8bc8 (4.5:1 as text on page and panel).

Still to judge by eye: glow and route stay in two close blues, so the reached part of the route is not very distinct (the site's red would contrast better, but no exact red was readable); the dark variant, which the site does not have.
