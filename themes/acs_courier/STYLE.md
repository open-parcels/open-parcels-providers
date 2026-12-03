# ACS Courier: style brief

Looked at https://www.acscourier.net/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/acs_courier.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, busy and practical: a Greek courier portal with two stacked notice bars (pale blue information, bright yellow warning), a light grey utility header, then a large photo hero with a white tracking box. Brand personality is energetic red on neutral greys; lots of content stacked under the hero (promotions, news cards).

## 2. Colour roles

- Brand/primary: signal red `#e3001c` (menu button block, Register button, e-Courier link, icons; logo red `#ee151f`; about 3%).
- Secondary: dark charcoal `#3c3c3c` (Login button, round search button, nav text).
- Notice bars: information `#cbe2f0`, warning `#ffe200` (yellow, ~7% each at the top).
- Backgrounds: body `#efefef`, header `#f5f5f5`, cards and tracking box `#ffffff`, light sections `#fafafa`.
- Text: body `#212529`, nav/copy `#3c3c3c`, headings on photo white, black notice text.
- Links: underlined black in the notice bars, grey `#3c3c3c` elsewhere; red for brand actions. Input border `#707070`.

## 3. Typography

- Family: Roboto (web font; Inter also loaded); substitute `Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif`.
- Body 16px/24px; nav 14px weight 400; hero H1 56px weight 700 (line 1.2), subline H2 40px weight 500.
- Nav and buttons in sentence case (Greek), no uppercase except the small `e-ΚΛΗΣΗ COURIER` link.

## 4. Shape and spacing

- Buttons square (0px radius), round icon buttons (50%); cards and tracking box 4px.
- Header 64px, flat, no shadow; inputs 1px `#707070` border, square.
- Content width about 1070px; medium density, sections separated by grey page gaps.

## 5. Components

- Header: red square hamburger block at the far left, logo, four text nav items, right side a white outlined `e-ΚΛΗΣΗ COURIER` chip, a round charcoal search button, red filled `Εγγραφή` (Register) and charcoal filled `Σύνδεση` (Login) buttons, language link.
- Primary button: red fill, white label, square; secondary: charcoal fill, white label.
- Tracking widget: large white box centred on the hero photo ("Αριθμός Αποστολής" field).
- Cards: white promo cards with an image on the left half.
- Notice bars: full-width, coloured background, bold label + underlined link, close × on the right.

## 6. Imagery and icons

Warm, darkened photos (parcels, staff in red uniform) under white headline text; promo artwork in deep red. Icons are small line glyphs (custom icon font `ACS_Icons`). The red hamburger block and red uniforms make red the dominant brand impression.

## 7. Theme mapping

- `accent` = `#e3001c` with white labels (5.0:1).
- `bg` = `#efefef`, `panel-solid` = white, `text` = `#212529`, `text-soft` = `#3c3c3c`.
- Second colour: warning yellow `#ffe200` for the glow and the reached map route.
- Dark variant: neutral charcoal page taken from `#3c3c3c` instead of the draft's red-tinted one; red accent kept with white labels.
- Radius 4px (cards); the site's buttons are square, so a designer may want 2px.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#efefef` | `#ffffff` | `#212529` (13.4:1) | `#696b6d` (4.7:1) | `#e3001c` / `#ffffff` (4.9:1) | `#bf0018` (5.7:1) |
| dark | `#131313` | `#222222` | `#f5f5f5` (17.0:1) | `#a4a4a4` (6.4:1) | `#e3001c` / `#ffffff` (4.9:1) | `#ff2b46` (4.3:1) |

Changed from the draft: light `bg` `#fef8f8` → `#efefef`; light `accent` `#e30613` → `#e3001c`; light `text` `#221112` → `#212529`; dark `bg` `#1c0d0e` → `#131313`; dark `accent` `#e30613` → `#e3001c`; dark `text` `#f6f3f3` → `#f5f5f5`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif`; `radius` `2px` → `4px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the yellow glow on the grey page (it is a warning colour on the site); square vs 4px buttons; the neutral dark variant.
