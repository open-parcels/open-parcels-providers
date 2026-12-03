# Swiss Post: style brief

Looked at https://www.post.ch/de in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/swiss_post.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Sober, Swiss-design national post site (redirects to /de): a white header with the famous yellow square logo (red-outlined Swiss cross + black P) flush top left, a light utility row (Standorte, Jobs, Über uns, Hilfe und Kontakt, Meine Post, DE) and large light-weight nav (Briefe versenden, Pakete versenden, Post empfangen, Weitere Angebote, Geschäftslösungen), search and Login with thin icons; then 'Sendung verfolgen' over a full-width post-yellow tracking band with a thick-bordered white input and a charcoal 'Suchen' button; six white outlined service tiles with thin teal line icons (Shop, Preise, Paketetiketten, Pakete abholen lassen, Personalisierte Briefmarken, Umzug melden); a large yellow 'Post für Sie' block and thin yellow decorative curves with a paper plane. The cookie bar (white, outlined buttons, a charcoal 'Alle Cookies akzeptieren') covers the bottom and dims the page.

## 2. Colour roles

- Post yellow `#ffcc00`: logo square, tracking band, 'Post für Sie' block, decorative lines (~30% of the first screen).
- Charcoal `#333333`: primary buttons ('Suchen', cookie accept) with white labels.
- Logo red `#ff0000` only in the Swiss cross outline.
- Text: black headings and input, `#666666` tile labels and links; tiles have grey 1–2px borders; page white with an off-white `#faf9f8` section.
- Service icons in a teal/green line colour.

## 3. Typography

- Family: 'Swiss Post Sans' (the post's own face). Stack: `"Swiss Post Sans", system-ui, "Segoe UI", Arial, sans-serif`.
- h2 28px / 33.6px weight 300 for most headings (light), section titles heavier; nav ~20px light; tile labels 13px / 19.5px grey; body 15px / 18px; input 17px.
- Sentence case, light weights.

## 4. Shape and spacing

- Nearly square: buttons 3px, input square with a 2px black border, tiles square with thin borders; round back-to-top button.
- Header ~120px (logo square 120×120 flush left); content 1184px (208–1392px).
- Calm, gridded, medium density.

## 5. Components

- Header: logo square, utility links, main nav, search and Login icons.
- Tracking band: icon, bordered input, charcoal button on yellow.
- Service tiles: outlined squares with line icons; 'Alle Onlinedienste' arrow link.
- Feature blocks in yellow and grey.
- Cookie bar with three buttons.

## 6. Imagery and icons

Thin teal line icons, yellow hand-drawn curves and a paper plane; the logo square; little photography above the fold.

## 7. Theme mapping

- `accent` = post yellow `#ffcc00` with black labels (about 14:1), as yellow areas on the site carry black text.
- Second colour: the logo's red `#ff0000` for the glow and reached route.
- `bg`/panels white, `text` black, muted `#595959` (the site's `#666666` tile text, darkened a little for panels).
- Light `accent-hover` and `focus` become a dark olive-yellow, since yellow cannot be read as text on white.
- Dark variant: neutral `#141414` with `#212121` panels, the same yellow with black labels.
- Radius 3px; Swiss Post Sans stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#595959` (7.0:1) | `#ffcc00` / `#000000` (13.9:1) | `#8c7000` (4.7:1) | `#af8c00` (3.2:1) |
| dark | `#141414` | `#212121` | `#faf9f8` (15.7:1) | `#a7a7a6` (6.8:1) | `#ffcc00` / `#000000` (13.9:1) | `#ffd21f` (11.4:1) | `#ffda47` (12.1:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `text` `#221f11` → `#000000`; dark `bg` `#1c190d` → `#141414`; dark `text` `#f6f6f3` → `#faf9f8`; `font` `"Frutiger", "Segoe UI", "Helvetica Neue", Arial, sans-serif` → `"Swiss Post Sans", system-ui, "Segoe UI", Arial, sans-serif`; `radius` `0px` → `3px`.
Contrast adjustments: light accent-hover #e6b800 -> #8c7000 (4.5:1 as text on page and panel); light focus #b49000 -> #af8c00.

Still to judge by eye: the site's buttons are charcoal, not yellow — a designer may prefer charcoal buttons with yellow as a surface colour; the red route; the dark variant, which the site does not have.
