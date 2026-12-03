# Correos: style brief

Looked at https://www.correos.es/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/correos.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Spanish national post: institutional yet warm. A thin yellow strip on top, a white header with the blue post-horn emblem, a large grey-bordered search/tracking field in the middle, blue uppercase links right; a second white nav row with blue/yellow promo tabs. Content is a yellow `#ffcd00` hero card with a rounded right side next to a photo, then white sections with soft illustrations. Yellow and navy carry everything; generous, friendly, readable.

## 2. Colour roles

- Brand/primary: Correos yellow `#ffcd00`: top strip, hero card (~27% of the first screen), Seguros AXA tab, chatbot bubble.
- Secondary: navy `#002e6d` (~22%): nav text, filled buttons ("LO QUIERO", "SEGURO, TE LLAMAMOS"), cookie panel, O2 tab, the logo.
- Hover colours from the site's tokens: yellow `#b38f00`, navy `#000042`; shadow navy `#002453`.
- Backgrounds: white; cool grey `#f3f2f2`, `#f5f5f5`, `#e5eaf0` for sections; ash blue `#e8f6fa`/`#c3e4eb`.
- Text: body `#333333`, muted `#6d6d6d`, input placeholder `#949494`; white on navy.
- Status: green `#348f41`, red `#f32735`, orange `#e47501` (alert banner stripe), ice blue `#1ecad3`.
- Borders: inputs grey `#949494`, header shadow `0 10px 20px rgba(0,0,0,0.1)`.

## 3. Typography

- Family: Cartero (Correos' own typeface, webfont) with Helvetica Neue fallback; Roboto on some buttons. Stack: `Cartero, "Helvetica Neue", Helvetica, Arial, sans-serif`.
- h2 24px weight 700, line-height ~36px; body 16px with a loose ~1.5 line-height (hero text ~18px, line-height 30px); nav 16px weight 400 (active weight 700 with underline).
- Buttons and header links UPPERCASE weight 700.

## 4. Shape and spacing

- Buttons 8px radius; hero card with a large rounded right edge (~16px); round carousel arrows; tracking field slight 2px radius with a grey/yellow border.
- Header 88px plus a 56px second row, soft drop shadow; content width ~1320px (140–1460px). Comfortable density.

## 5. Components

- Header: emblem + hamburger, Particulares/Empresas tabs, large search field "Nº de seguimiento, producto o servicio", CORREOS MARKET and INICIAR SESIÓN with line icons.
- Sub-nav: Enviar, Recibir, Burofax, Servicios Financieros, Filatelia, plus navy (Telefonía O2) and yellow (Seguros AXA) tabs.
- Alert banner: white with an orange icon block.
- Hero carousel: yellow card, navy filled button, photo; promo cards with spot illustrations below.
- Cookie panel: navy with white outlined uppercase buttons.

## 6. Imagery and icons

Product/campaign photography, soft flat spot illustrations (people, phones), a friendly robot chatbot; line icons in navy.

## 7. Theme mapping

- `accent` = Correos yellow `#ffcd00` with navy `#002e6d` labels (about 10:1), matching the site's yellow tab with dark text.
- `bg`/panels white, `text` `#333333`, muted `#6d6d6d`.
- Second colour: navy `#002e6d` for the glow and reached route.
- Dark variant: navy-black `#0b1220` with `#15213a` panels and the same yellow.
- Radius 8px from the buttons; Cartero stack (falls back to Helvetica/Arial).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#6d6d6d` (5.2:1) | `#ffcd00` / `#002e6d` (8.7:1) | `#b49000` (3.0:1) |
| dark | `#0b1220` | `#15213a` | `#f6f6f3` (17.3:1) | `#a1a4a7` (6.4:1) | `#ffcd00` / `#002e6d` (8.7:1) | `#ffdb47` (11.8:1) |

Changed from the draft: light `bg` `#fffef7` → `#ffffff`; light `text` `#221f11` → `#333333`; dark `bg` `#1c190d` → `#0b1220`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Cartero, "Helvetica Neue", Helvetica, Arial, sans-serif`; `radius` `4px` → `8px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the site's primary buttons are navy with white text; a designer may prefer navy as the light accent and yellow only as highlight. The yellow focus ring is darkened for contrast.
