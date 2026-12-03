# Cainiao: style brief

Looked at https://global.cainiao.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/cainiao.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Dark-hero tracking portal: a deep indigo-to-blue hero with light-speed streaks, a glossy blue "Click to cainiao.com" button, a centred white tracking pill with a blue Track button and a cute robot mascot in a blue parcel; below, a pale grey-blue page with white cards. Techy, friendly, focused on one task.

## 2. Colour roles

- Brand/primary: Cainiao blue `#2277ff` (Track button, buttons, mascot box), darker link blue `#284cc0`, `#0066ff`.
- Secondary: green `#0ebf00` for highlighted numbers ("200+").
- Hero: indigo `#1a1f6b` → blue `#3550d8` gradient (~50% of the first screen).
- Backgrounds: page `#eef1f7`, cards `#ffffff` with `rgba(0,0,0,0.06) 0 2px 4px` shadows.
- Text: `#000000` headings, body `#666666`, muted `#999999`.

## 3. Typography

- Family: browser default sans (Chinese sites fall back to PingFang/YaHei); substitute `"PingFang SC", "Microsoft YaHei", system-ui, "Segoe UI", Roboto, Arial, sans-serif`.
- Hero title ~40px light; Track 18px bold; card titles 16px; body 12–14px with 1.6 line height.
- Sentence case.

## 4. Shape and spacing

- Pill shapes: tracking field and Track button 24px radius; hero button 18px; cards 4px; small heading bars (blue 3px left rule).
- Soft shadows on cards; content width ~1200px.

## 5. Components

- Header: CAINIAO | GET lockup white on the hero, language pill on the right (dark translucent).
- Tracking widget: white pill input with magnifier and an inset blue pill Track button, example-number chip below.
- Cards: Product Guidance (illustrated, outlined blue button), About us, Supports 200+ countries with a globe.

## 6. Imagery and icons

3D mascot (robot in parcel), light-streak background, soft illustrated globe; small 3D figures in cards.

## 7. Theme mapping

- `accent` = `#2277ff`, darkened slightly for white labels (see adjustments); `focus` the link blue `#284cc0`.
- `bg` `#eef1f7`, panels white, `muted` `#666666`.
- Second colour: highlight green `#0ebf00` for the glow and reached route.
- Dark variant: deep indigo from the hero (`#0b1235` / `#141e4d`).
- Radius 8px as a middle ground between pill controls and 4px cards (draft 20px was too round for panels).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#eef1f7` | `#ffffff` | `#1a1a1a` (15.4:1) | `#666666` (5.1:1) | `#0e6bff` / `#ffffff` (4.6:1) | `#284cc0` (6.4:1) |
| dark | `#0b1235` | `#141e4d` | `#f3f4f6` (16.6:1) | `#9fa3b1` (6.3:1) | `#0e6bff` / `#ffffff` (4.6:1) | `#5597ff` (5.5:1) |

Changed from the draft: light `bg` `#eff2f9` → `#eef1f7`; light `accent` `#284cc0` → `#0e6bff`; light `text` `#111522` → `#1a1a1a`; dark `bg` `#0d111c` → `#0b1235`; dark `accent` `#284cc0` → `#0e6bff`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"PingFang SC", "Microsoft YaHei", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; `radius` `20px` → `8px`.
Contrast adjustments: light accent #2277ff -> #0e6bff so the #ffffff label reaches 4.5:1; dark accent #2277ff -> #0e6bff so the #ffffff label reaches 4.5:1.

Still to judge by eye: radius (pill controls vs. square cards); green as second colour is minor on the site.
