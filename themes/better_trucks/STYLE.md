# Better Trucks: style brief

Looked at https://www.bettertrucks.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/better_trucks.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Mixed light/dark tech-logistics look: a white header with the blue chevron logo and an outlined pill, then a dark slate hero announcing the Uber Freight partnership with white uppercase headline, a stylised dark map with a bright blue route, and a light-blue CTA. Modern, calm, confident.

## 2. Colour roles

- Brand/primary: Better Trucks blue: logo/route `#4195f5`, link and nav accent `#406fef`, light-blue CTA (about `#5cbcf5`).
- Secondary: lime green `#82c344` ("LET'S TALK" and Track buttons further down).
- Backgrounds: white header (`#ffffff`, soft shadow `rgba(36,50,66,0.08) 0 2px 10px`), dark slate hero/sections (about `#2b3443`, ~80% of the first screen).
- Text: headings `#243242`-ish dark slate, body `#48576e`, muted `#969daa`, white on dark.

## 3. Typography

- Family: Gilroy (Medium/Bold/ExtraBold, licensed); substitute `Montserrat, "Segoe UI", Verdana, Arial, sans-serif`.
- Hero headline ~44px weight 800 UPPERCASE; section heads 26px weight 800; body 16px/24px weight 500.
- Nav and buttons uppercase bold 15–16px.

## 4. Shape and spacing

- Buttons 4px radius; the header CTA is a fully rounded outline pill; inputs 4px.
- Header 112px with a soft shadow; flat dark sections.
- Content width ~1200px; spacious.

## 5. Components

- Header: logo left, outlined pill (login/track) right.
- Hero: co-brand lockup (Better Trucks | Uber Freight), uppercase headline, light-blue filled button with dark label.
- Buttons further down: lime green fill, white uppercase label.
- Tracking: white input with 4px radius.

## 6. Imagery and icons

Stylised isometric map illustration with white vans and blue pins; no photos in the first screen. Dark slate is the large colour block.

## 7. Theme mapping

- `accent` = link blue `#406fef` (white labels; darkened slightly if needed) in light, logo blue `#4195f5` in dark.
- `bg`/panels white, `text` dark slate, `text-soft` `#48576e`.
- Second colour: lime `#82c344` for the glow and the reached map route.
- Dark variant: the hero slate `#1f2733`/`#2b3443`.
- Radius 4px. The draft used light sky `#35a5e8` with dark labels; now a deeper blue with white labels as the site's links.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#243242` (13.0:1) | `#707782` (4.5:1) | `#3b6bef` / `#ffffff` (4.6:1) | `#1a52ec` (6.1:1) |
| dark | `#1f2733` | `#2b3443` | `#ffffff` (15.0:1) | `#aeb1b6` (5.8:1) | `#0a70eb` / `#ffffff` (4.6:1) | `#4596f7` (4.2:1) |

Changed from the draft: light `bg` `#e8eff5` → `#ffffff`; light `accent` `#35a5e8` → `#3b6bef`; light `text` `#111c22` → `#243242`; dark `bg` `#0d161c` → `#1f2733`; dark `accent` `#35a5e8` → `#0a70eb`; dark `text` `#f3f5f6` → `#ffffff`; `font` `"Helvetica Neue", Helvetica, Arial, sans-serif` → `Gilroy, Montserrat, "Segoe UI", Verdana, Arial, sans-serif`; `radius` `2px` → `4px`.
Contrast adjustments: light accent #406fef -> #3b6bef so the #ffffff label reaches 4.5:1; dark accent #4195f5 -> #0a70eb so the #ffffff label reaches 4.5:1.

Still to judge by eye: whether the lime should be the accent (the site's own buttons are lime but white on lime is unreadable, so it stays secondary).
