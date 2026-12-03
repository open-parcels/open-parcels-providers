# Canpar Express: style brief

Looked at https://www.canpar.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/canpar.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, clean Canadian B2B courier: white two-row header, a photo hero of a smiling courier in a navy uniform with white headline, a red swoosh line under the hero echoing the logo, a centred tracking row, an icon toolbar, then pale blue-grey card sections. Calm, professional, navy/red.

## 2. Colour roles

- Brand/primary: Canpar navy blue `#004b8e` (logo, outlined buttons Log In / Track, link underlines).
- Secondary: red `#d93835` (swoosh, round arrow button, link underline, location icon).
- Backgrounds: white, section `#f2f5f8`.
- Text: `#0d1c2b` for everything; white on the photo.
- Borders: inputs `#dcdde0`; cards with `rgba(13,28,43,0.1) 0 0 30px` shadows.

## 3. Typography

- Family: Roboto; same stack.
- Nav 21px weight 300 (main) and 17px weight 500 (utility); section headings 30px weight 300; hero ~42px bold; body 17px/1.7.
- Sentence case for nav and buttons.

## 4. Shape and spacing

- Buttons 5px, outlined 2px navy; inputs 5px; cards 10px top corners; round red arrow buttons.
- Header 144px, no shadow; content ~1200px; airy.

## 5. Components

- Header: logo left; utility row (Careers, Contact, Locations, Register, outlined Log In, FR) and main row (Shipping, Tracking, Solutions, Support, search icon).
- Tracking row: "Track" label, input, outlined navy Track button, red-underlined "Advanced Tracking" link.
- Toolbar: five line icons with labels separated by dividers.

## 6. Imagery and icons

Real staff photography; navy/red line icons. Red swoosh curve as the brand graphic.

## 7. Theme mapping

- `accent` = navy `#004b8e` with white labels (8.8:1); dark mode uses a lighter blue.
- `bg`/panels white, `text` `#0d1c2b`.
- Second colour: red `#d93835` for the glow and reached route.
- Dark variant: navy-black `#0a1520`.
- Radius 5px.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0d1c2b` (17.2:1) | `#5a6573` (5.9:1) | `#004b8e` / `#ffffff` (8.8:1) | `#00386a` (11.8:1) |
| dark | `#0a1520` | `#13243a` | `#f3f5f6` (16.8:1) | `#9fa4a9` (6.2:1) | `#1d63b0` / `#ffffff` (6.1:1) | `#3686de` (4.2:1) |

Changed from the draft: light `bg` `#f8fafc` → `#ffffff`; light `accent` `#1a54a6` → `#004b8e`; light `text` `#111822` → `#0d1c2b`; dark `bg` `#0d131c` → `#0a1520`; dark `accent` `#1a54a6` → `#1d63b0`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `5px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: red vs navy as the accent; the site's buttons are outlined navy, which the theme renders filled.
