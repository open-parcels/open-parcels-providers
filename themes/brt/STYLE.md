# BRT: style brief

Looked at https://www.brt.it/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/brt.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, clean and quiet Italian corporate site (Geopost/DPD family): slim white header with light nav, a grey phishing-alert bar, a hero slider with a tracking box on the right, then four rounded tiles in red, charcoal, taupe and light grey. Minimal, lots of white, light-weight type.

## 2. Colour roles

- Brand/primary: BRT red `#dc0032` (logo cube, tracking search button, first tile, link accents; ~3%).
- Secondary: charcoal `#414042` (text and the myBRT tile), taupe `#cac4be` (tile), light grey `#e6e7e8` (alert bar, tile).
- Backgrounds: white page.
- Text: `#414042` everywhere; placeholder `#808285`; links red with a chevron.

## 3. Typography

- Family: Pluto Sans (Light/Regular/ExtraLight; DPD group font); substitute `"Segoe UI", "Helvetica Neue", Arial, sans-serif` (light weights).
- H1 30px weight 300; H3 18px weight 300; nav 14px weight 300; body 13px/19.5px.
- Sentence case; overall very light weights.

## 4. Shape and spacing

- Tiles and buttons 7px radius; tracking input square with a square red search button.
- Header 66px, flat with a hairline under it.
- Content width ~1100px; airy.

## 5. Components

- Header: logo, six light nav links, search and hamburger icons.
- Alert bar: light grey, warning icon, red "Approfondisci" link with chevron.
- Tracking widget: "Dov'è la mia spedizione?" with a white input and a red square search button.
- Tiles: coloured rounded cards with title, text and a chevron link.
- Chat: red "Aiuto?" bubble and a mascot icon.

## 6. Imagery and icons

Photography in the hero slider and news cards; thin line icons. No large brand-colour blocks except the red tile.

## 7. Theme mapping

- `accent` = `#dc0032` with white labels (5.4:1).
- `bg`/panels white, `text` `#414042`, `muted` a slightly darker grey than the placeholder.
- Second colour: charcoal `#414042` for the glow and reached route (as the draft).
- Dark variant: neutral charcoal `#1c1c1d`/`#2b2a2c` from the brand greys.
- Radius 7px from the tiles and buttons.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#414042` (10.3:1) | `#68676a` (5.6:1) | `#dc0032` / `#ffffff` (5.1:1) | `#b8002a` (6.8:1) |
| dark | `#1c1c1d` | `#2b2a2c` | `#f6f3f4` (15.4:1) | `#a8a6a7` (5.9:1) | `#dc0032` / `#ffffff` (5.1:1) | `#ff2456` (3.8:1) |

Changed from the draft: light `bg` `#fef7f9` → `#ffffff`; light `text` `#221115` → `#414042`; dark `bg` `#1c0d11` → `#1c1c1d`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Pluto Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `7px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the charcoal reached-route colour on dark map tiles.
