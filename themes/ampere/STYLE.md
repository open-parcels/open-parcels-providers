# Ampère: style brief

Looked at https://www.amperebezorgt.nl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ampere.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, fresh and friendly Dutch green-logistics brand: a pale blue utility strip, white header with green bold nav, then a big green-gradient photo hero (Ampère van with a bol. livery) with white extra-bold headline, white check-list and a yellow pill CTA. Calm overall, playful rounded shapes, sustainability mood.

## 2. Colour roles

- Brand/primary: Ampère green family: deep `#007a39`, mid `#23a36d` (nav, links), bright `#00cc7a` (logo, small headings); green hero overlay covers ~45% of the first screen.
- Secondary: lemon yellow `#ffec47` (CTA pill, ~1%).
- Utility strip: pale blue `#e0f4ff` with blue `#0088cc` text.
- Backgrounds: white `#ffffff` everywhere else.
- Text: white on the hero, pale green `#e7f8f1` small heading, body black; no status colours visible.

## 3. Typography

- Family: Poppins (Google Fonts); substitute `Poppins, Nunito, "Segoe UI", system-ui, sans-serif`.
- Hero H1 48px weight 800, line height 64px; small headings 16px weight 800; nav 14px weight 800 in green; check-list 16px regular.
- Sentence case for nav and CTA.

## 4. Shape and spacing

- CTA is a full pill (8000px radius); the map illustration below sits in a large circle.
- No borders or shadows on the header; the utility tabs are small rounded chips (white active chip).
- Content width about 1200px; airy, medium density.

## 5. Components

- Utility strip: `Zakelijk` / `Consument` audience switch, active one a white rounded chip.
- Header: green Ampère wordmark left, four green bold nav links right, no buttons.
- Primary CTA: yellow pill with dark label ("Bekijk direct hoe je kunt starten").
- Partner logos in white below the CTA (bol., postnl, Decathlon, Shopify).

## 6. Imagery and icons

Photography tinted with a translucent green gradient, plus a big curved "e" line motif; map illustration in a circle. Icons are white line check marks. The green hero is the large brand-colour block.

## 7. Theme mapping

- `accent` = deep green `#007a39` with white labels (5.4:1) in light; the dark variant uses the mid green `#23a36d` (darkened as needed for white labels).
- `bg`/panels white; `text` a very dark green.
- Second colour: CTA yellow `#ffec47` for the glow and the reached map route.
- Dark variant: derived dark green page.
- Radius 16px (rounded chips and pills; the draft's 20px was a bit rounder than cards need).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0f2a1c` (15.3:1) | `#6c776f` (4.7:1) | `#007a39` / `#ffffff` (5.5:1) | `#005628` (8.9:1) |
| dark | `#0d1c14` | `#162d20` | `#f3f6f5` (16.2:1) | `#a0a8a4` (6.0:1) | `#1c8758` / `#ffffff` (4.5:1) | `#28c27f` (6.4:1) |

Changed from the draft: light `bg` `#f7fbf9` → `#ffffff`; light `text` `#112219` → `#0f2a1c`; dark `accent` `#007a39` → `#1c8758`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `Poppins, "Nunito", "Segoe UI", system-ui, sans-serif`; `radius` `20px` → `16px`.
Contrast adjustments: dark accent #23a36d -> #1c8758 so the #ffffff label reaches 4.5:1.

Still to judge by eye: whether the yellow should become the button colour (it is the site's only CTA) instead of green; the dark green tint.
