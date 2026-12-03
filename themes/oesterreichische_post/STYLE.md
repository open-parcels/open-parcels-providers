# Österreichische Post: style brief

Looked at https://www.post.at/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/oesterreichische_post.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Strong, no-nonsense Austrian Post: a solid post-yellow header bar with the black post-horn logo and a white search field with a blue square search button, a light-grey nav row, then a hero card with a thick black rule above a heavy black headline and a square blue arrow button, beside seasonal photography (a yellow post box ornament). Square corners, yellow + black + one functional blue. A yellow-headed cookie dialog covers the centre of the screenshot. (Site redirects to /en.)

## 2. Colour roles

- Brand: post yellow `#ffdc00` (header bar ~12%, dialog title bar); black `#000000` (logo horn, headings, thick rules, footer background).
- Action: blue `#0078c8` (search button, CTA buttons with white label and arrow, links underlined); ~5%.
- Backgrounds: white; nav row and panels `#f4f4f4` / `#f1f4f5`.
- Text: body `#222222`; secondary `#666666`; headings black; white on blue and on the black footer.
- Borders: inputs 1px `#d9d9d9`; thin grey dividers between nav items.

## 3. Typography

- Families: PostSans (proprietary) and PostSansOffice; `post_icons` icon font. Stack: `"PostSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h1/h2 48px weight 700, line-height 62px; section headings ~24px bold; nav 16px regular; buttons 16px weight 700; body 16px / 25px.
- Sentence case.

## 4. Shape and spacing

- 0px radius everywhere: buttons, inputs, search button, cards, dialog.
- Blue buttons are wide with the label left and an arrow right; a 5px black rule sits above headlines.
- Header 130px (80px yellow bar + 50px grey nav); content ~1440px (x 80–1520); medium density.

## 5. Components

- Header: logo left; search field + square blue search button, account and cart icons on the right.
- Nav row: Send, Receive, Services, … with thin dividers; EN + globe.
- Hero: white card with black rule, headline, body copy and a blue "Find out more now →" button over a photo.
- "Directly to" panel: icon + label shortcuts (AllesPost, pick-up service, Parcel Stamp, Vacation hold mail, E-letter, All Services).
- Promo panel "Use all postal services" with a blue "Start registration →" button.
- Footer: black with white text.

## 6. Imagery and icons

Seasonal close-up photography featuring the yellow post brand; small blue/black line icons; the black post horn on yellow.

## 7. Theme mapping

- `accent` = action blue `#0078c8` with white labels (~4.6:1, deepened by the build if needed), as on every CTA.
- `bg`/panels white, `text` `#222222`, muted `#666666`.
- Second colour: post yellow `#ffdc00` for the glow and reached route.
- Dark variant: neutral `#121212` with `#1f1f1f` panels (the site's footer is black).
- Radius 0px; PostSans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#222222` (15.9:1) | `#666666` (5.7:1) | `#0078c8` / `#ffffff` (4.6:1) | `#0063a4` (6.3:1) |
| dark | `#121212` | `#1f1f1f` | `#f3f5f7` (17.1:1) | `#a2a3a5` (6.5:1) | `#0078c8` / `#ffffff` (4.6:1) | `#10a0ff` (5.9:1) |

Changed from the draft: light `bg` `#f4f3ed` → `#ffffff`; light `accent` `#ffdc00` → `#0078c8`; light `text` `#222011` → `#222222`; dark `bg` `#1c1a0d` → `#121212`; dark `accent` `#ffdc00` → `#0078c8`; dark `text` `#f6f6f3` → `#f3f5f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"PostSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: yellow is the true brand colour but the site never uses it for buttons, so it is only the second colour here; 0px radius; the dark variant, which the site does not have.
