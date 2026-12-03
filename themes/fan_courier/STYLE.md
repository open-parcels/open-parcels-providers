# FAN Courier: style brief

Looked at https://www.fancourier.ro/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/fan_courier.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Romanian market-leader FAN Courier: energetic and illustrated. A blue gradient header (`#475f9a` → violet-blue) with the winged FAN emblem hanging in a white pennant tab, white uppercase nav, a white pill BUSINESS and a sky-blue pill LOGIN selfAWB; a deep navy hero with thin light-blue city line-art, a heavy white headline "Urmărește livrarea", and a white pill tracking field with a joined sky-blue "Caută" button; a colourful FANbox locker illustration on the left and a woman with a phone on the right. Three white cards with diagonal blue corner flashes and round icon badges overlap the hero's bottom.

## 2. Colour roles

- Brand/primary: sky blue `#2daae1` (buttons, links, chat bubble, side tabs; ~3%).
- Secondary: navy `#0f2345` (logo, hero background ~`#1d1d34`/`#16193a`, footer `#1d1d34`), mid blue `#475f9a` (logo wings, header gradient).
- Pale blue `#bad2ed` (logo highlight, hero line art).
- Backgrounds: white (~42%), navy hero.
- Text: `#181818` body, headings navy `#23233d`, `#1a2643`; white on dark.
- Borders: inputs `#dee2e6`; outline pills `#e6e6ea` or sky blue; card shadow `rgba(18,18,18,0.24) 0 1px 2px`.
- Illustrations add pink, yellow, teal and red.

## 3. Typography

- Family: Museo Sans (Adobe Fonts). Stack: `"Museo Sans", museo-sans, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- H1 48px/60px weight 900 white; card titles 32px/40px weight 900 navy; nav 16px weight 700 UPPERCASE; buttons 16–20px weight 600; body 16px/24px.
- Very heavy display weight is characteristic.

## 4. Shape and spacing

- Pills everywhere (99px): buttons, tracking field (35px/99px joined halves), cookie buttons; cards 8px radius with a diagonal blue triangle in the top-left corner; round white icon badges with shadows.
- Header 95px; content width ~1500px (52–1548px). Medium density.

## 5. Components

- Header: pennant logo tab, SUNT EXPEDITOR ▾, SUNT DESTINATAR ▾, DESPRE NOI ▾, CARIERE, search, RO ▾, white BUSINESS pill, sky-blue LOGIN selfAWB pill with icons.
- Hero tracking: white pill input "Număr AWB sau referința" + sky-blue "Caută" with magnifier.
- Service cards: FANbox, Expediază acum, Locații FAN.
- Vertical side tabs (Alertă, Lasă-ne un mesaj) and a round chat bubble.
- Cookie bar: sky-blue filled and outlined pills with check/cross icons.

## 6. Imagery and icons

Playful flat illustrations (FANbox locker characters), thin line-art cityscapes, cut-out lifestyle photos, line icons in round badges.

## 7. Theme mapping

- `accent` = sky blue `#2daae1`. White on it is only about 2.7:1, so light mode keeps the site's white labels and darkens the blue for buttons; dark mode keeps the true sky blue with navy `#0f2345` labels.
- Second colour: navy `#0f2345` for the glow and reached route.
- `bg`/panels white, `text` `#181818`, muted `#555a66`.
- Dark variant: navy `#0e1022` with `#1d1d34` panels (the site's footer colour).
- Radius 8px from the cards (buttons on the site are pills); Museo Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#181818` (17.8:1) | `#555a66` (6.9:1) | `#147da5` / `#ffffff` (4.7:1) | `#106585` (6.5:1) |
| dark | `#0e1022` | `#1d1d34` | `#f3f5f6` (17.2:1) | `#a1a3aa` (6.5:1) | `#2daae1` / `#0f2345` (5.9:1) | `#6bc3ea` (8.3:1) |

Changed from the draft: light `bg` `#f8fbfe` → `#ffffff`; light `accent` `#1b6bdb` → `#147da5`; light `text` `#111822` → `#181818`; dark `bg` `#0d131c` → `#0e1022`; dark `accent` `#1b6bdb` → `#2daae1`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `"Museo Sans", museo-sans, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `20px` → `8px`.
Contrast adjustments: light accent #2daae1 -> #147da5 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darker light-mode blue vs the site's bright sky blue; the navy hero could make a stronger dark variant reference.
