# SEUR: style brief

Looked at https://www.seur.com/es/index.html in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/seur.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Spanish parcel network (DPD group) with a two-colour scheme: a white header with the blue-bar + orange 'SEUR' logo, light-weight grey nav (Enviar, Recibir, Devolver, miSEUR, Empresas, Puntos Pickup, Ayuda), search and bell icons, a solid orange-red 'Inicia sesión o regístrate' button and a burger. The hero is a mosaic: a deep blue block with a large thin headline 'Poder centrarte en tu negocio y no en el transporte', a white block 'MEJOR CON SEUR' with an orange arrow tile, a photo of a smiling small-business owner, and a blue 'Haz tu envío' form with an orange full-width 'Enviar' button. Below: a grey notice strip with orange text, an orange 'PYME' tile and a blue tracking tile with a small input and orange search button. The dark cookie panel (`#323334`, orange buttons) covers the bottom and dims the page.

## 2. Colour roles

- SEUR orange-red `#e9502a` / `#ea4f26`: buttons (white labels), the logo wordmark, arrow tiles, notice text (~10% of the area and most coloured text).
- SEUR blue `#0163b4` / `#0063b3`: hero text block, shipping form, tracking tile (~18% together).
- Greys: charcoal `#323334` cookie panel and 'Configure' button, `#e6e7e8` / `#cacaca` notice strips, `#f0f0f0` sections; footer slate `#5f6a84`.
- Text: `#404142` / `#414042` dark grey body and nav, white on blue and orange.

## 3. Typography

- Family: 'PlutoSans' and 'PlutoSansDPDLight' (DPD group's Pluto Sans). Stack: `PlutoSans, "Segoe UI", Arial, Helvetica, sans-serif`.
- Hero headline ~32px light weight 300 with a bold word; 'MEJOR CON SEUR' uppercase ~36px; form title 28px light; tile titles 18px / 25px; nav 14px light (300); body 16px / 22.4px.
- Mostly light weights, uppercase for the slogan.

## 4. Shape and spacing

- Square: blocks, buttons and inputs have 0–2px radius; slider dots round.
- Header 65px with a thin grey rule; content 1200px (200–1400px).
- Medium density, blocky mosaic layout.

## 5. Components

- Header: logo, nav, search/notification icons, orange login button, burger.
- Hero mosaic with slider dots; blue shipping form (origin/destination country selects with flags, postcode fields, orange submit).
- Notice strip with a close ×.
- Action tiles: orange (B2B), blue (tracking with inline field), grey (Pickup points), promo image tile.

## 6. Imagery and icons

Warm small-business photography; thin white line icons in the tiles; flag icons; the bar-and-wordmark logo.

## 7. Theme mapping

- `accent` = SEUR orange-red `#e9502a`; light variant darkened just enough for white labels (white on `#e9502a` is 3.6:1), as on the site's white-on-orange buttons.
- Second colour: SEUR blue `#0063b3` for the glow and reached route.
- `bg`/panels white, `text` `#404142`, muted `#5f6062`.
- Dark variant: blue-black `#0b1622` with `#152434` panels from the blue, the full orange with a near-black label.
- Radius 2px; Pluto Sans stack.
- The draft accent was blue `#1d4fa0`; on the site every action is orange, blue fills the content blocks.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#404142` (10.2:1) | `#5f6062` (6.3:1) | `#d93d16` / `#ffffff` (4.5:1) | `#b93413` (5.9:1) | `#b93413` (5.9:1) |
| dark | `#0b1622` | `#152434` | `#f0f0f0` (14.3:1) | `#9ea2a6` (6.3:1) | `#e9502a` / `#111111` (5.1:1) | `#ed6e4f` (5.4:1) | `#f0856b` (6.4:1) |

Changed from the draft: light `bg` `#f8fafc` → `#ffffff`; light `accent` `#1d4fa0` → `#d93d16`; light `text` `#111722` → `#404142`; dark `bg` `#0d131c` → `#0b1622`; dark `accent` `#1d4fa0` → `#e9502a`; dark `text` `#f3f4f6` → `#f0f0f0`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `PlutoSans, "Segoe UI", Arial, Helvetica, sans-serif`.
Contrast adjustments: light accent #e9502a -> #d93d16 so the #ffffff label reaches 4.5:1.

Still to judge by eye: blue is as present as orange on the site (blocks and forms), but only glow and route use it; the darkened light orange; the dark variant, which the site does not have.
