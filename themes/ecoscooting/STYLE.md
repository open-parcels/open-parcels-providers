# Ecoscooting: style brief

Looked at https://www.ecoscooting.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ecoscooting.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Spanish/Portuguese e-commerce last-mile courier (Cainiao group). A full-screen photo of a sorting warehouse with a strong cobalt-blue overlay (`#1b5fc0`, ~69% of the first screen) carries a transparent header (white uppercase nav), a sporty italic white logo, a lime-green `#c9ff73` headline "Customize your last mile" and a white sub-line; a slanted blue parallelogram panel with a white rounded tracking field cuts into the bottom right. A Cookiebot banner covers the lower third of the screenshot.

## 2. Colour roles

- Brand/primary: cobalt blue `#1b5fc0` (hero overlay, tracking ribbon), bright blue `#198def` (secondary stripe), nav/link blue `#4881e3`, Cookiebot blue `#1032cf`.
- Secondary/highlight: lime `#c9ff73` for hero headlines.
- Backgrounds: white (~32% below the hero), pale blue `#def0ff`, slate `#445d73` (~3%).
- Text: `#141414` body on white, black headings (48px); white on blue; Material-style `rgba(0,0,0,0.87)` body default.
- Inputs: white pill with a blue search icon; borderless.

## 3. Typography

- Family: Roboto everywhere. Stack: `Roboto, "Segoe UI", Helvetica, Arial, sans-serif`.
- Hero H1 50px/48px weight 500 lime; section H1/H2 48px weight 500 black; hero sub-line ~24px weight 500 white; nav 14–16px weight 500 UPPERCASE; body 18px/27px; tracking field 24px.
- Utility row 16px regular with clock/headset icons.

## 4. Shape and spacing

- Tracking field fully rounded (pill) inside a slanted parallelogram ribbon; buttons ~4px (MUI); cookie buttons ~4px; cards 8px with large soft shadows.
- Header ~130px transparent over the hero (utility row with a hairline divider, then logo and nav); full-bleed layout with ~24px/108px gutters. Bold, sporty, low density.

## 5. Components

- Utility row: opening hours, Chat, flag language picker.
- Nav: BECOME A DSP, HOME DELIVERIES, PICKUP POINTS & LOCKERS, CUSTOMER SERVICE ▾ (white uppercase).
- Hero: lime headline, white sub-line.
- Tracking: "Track your shipment" label on a blue slanted ribbon, white pill input with a search icon.
- Cookie banner: Cookiebot with blue filled and outlined buttons.

## 6. Imagery and icons

Warehouse/operations photography under a blue duotone; slanted ribbons and stripes; sporty logo with scooter-wheel letters.

## 7. Theme mapping

- `accent` = cobalt `#1b5fc0` with white labels (about 6:1).
- Second colour: lime `#c9ff73` for the glow and reached route.
- `bg`/panels white, `text` `#141414`, muted `#5a6470`.
- Dark variant: navy `#0a1222` with `#142038` panels; accent lightened to the site's nav blue `#4881e3` (adjusted to keep white labels at 4.5:1).
- Radius 8px from cards; Roboto stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#141414` (18.4:1) | `#5a6470` (6.0:1) | `#1b5fc0` / `#ffffff` (6.1:1) | `#1750a1` (7.8:1) |
| dark | `#0a1222` | `#142038` | `#f3f4f6` (17.0:1) | `#9fa3aa` (6.4:1) | `#3472de` / `#ffffff` (4.6:1) | `#719de8` (5.9:1) |

Changed from the draft: light `bg` `#f8fafe` → `#ffffff`; light `accent` `#1f5fe0` → `#1b5fc0`; light `text` `#111622` → `#141414`; dark `bg` `#0d121c` → `#0a1222`; dark `accent` `#1f5fe0` → `#3472de`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `Roboto, "Segoe UI", Helvetica, Arial, sans-serif`.
Contrast adjustments: dark accent #4881e3 -> #3472de so the #ffffff label reaches 4.5:1.

Still to judge by eye: lime as a highlight colour (headline/emphasis) is not represented beyond glow/route; the slanted ribbon shapes cannot be expressed in tokens.
