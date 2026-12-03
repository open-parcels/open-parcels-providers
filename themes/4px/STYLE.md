# 4PX: style brief

Looked at https://www.4px.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/4px.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, calm and corporate. The homepage (redirects to /view/index.html, Chinese) is mostly pale grey with a full-width photo carousel under a white header; the only strong colour is a clear royal blue on round icon badges and the active nav item. Few elements, lots of air.

## 2. Colour roles

- Brand/primary: royal blue `#005adc` (active nav label and its 3px underline, round service icons; about 3% of the screen).
- Secondary: orange `#f39800` in the logo mark and the small news icon only (<1%).
- Page background `#f5f5f5` (~32% of the first screen), white `#ffffff` header and cards (~25%; the header is `rgba(255,255,255,0.6)` over the carousel).
- Text: headings and body `#333333`, nav `#4c4c4c`, muted `#666666`, disabled/old-version link `#cecece`.
- Links: blue `#005adc` for the active state; ordinary links are grey text. No success/warning/error colours visible.

## 3. Typography

- Family: `微软雅黑` (Microsoft YaHei); substitute `"Microsoft YaHei", "PingFang SC", system-ui, "Segoe UI", Roboto, Arial, sans-serif`.
- Body 12px/1.43 on `body`, nav 16px weight 400, section headings (H3) 40px weight 500, line height 44px, centred.
- No uppercase: Chinese labels in sentence form.

## 4. Shape and spacing

- Corners: cards about 4px; the tracking input is square with a 1px light grey border; icon badges are full circles.
- Header: 80px tall, soft shadow `rgba(0,0,0,0.1) 1px 2px 14px -2px`.
- Content width about 1170px centred; generous vertical whitespace between sections (~80px).

## 5. Components

- Header/nav: white, logo left, text nav centre with a blue underline on the active item, language/login/register links right in grey.
- Buttons: no filled buttons on the first screen; actions are round blue icon badges with a grey caption.
- Tracking widget: white card overlapping the carousel bottom, a news ticker line and a wide single input ("输入运单号查询物流轨迹") with a magnifier icon inside.
- Cards: white, small radius, soft shadow, no border.
- Footer not in the first screen (transparent background, `#333333` text).

## 6. Imagery and icons

Full-width photographic carousel (loads slowly; blank grey in the shot). Icons are solid blue line icons inside blue circles (service row) and blue outline pictograms (product row). No large brand-colour blocks besides the icons.

## 7. Theme mapping

- `accent` = blue `#005adc` with white labels (6.0:1); `accent-hover` a little darker.
- `bg` = `#f5f5f5`, `panel-solid` = white, `text` = `#333333`, `muted` = `#666666` (meets 4.5:1 on the grey page).
- Second colour orange `#f39800` goes to the glow and the reached map route.
- Dark variant: navy-tinted near-black page derived from the blue; same blue accent with white labels.
- Radius 4px from the cards.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f5f5f5` | `#ffffff` | `#333333` (11.6:1) | `#666666` (5.3:1) | `#005adc` / `#ffffff` (6.0:1) | `#004bb8` (7.1:1) |
| dark | `#0d121c` | `#161d2d` | `#f3f4f6` (17.0:1) | `#a0a3a8` (6.7:1) | `#005adc` / `#ffffff` (6.0:1) | `#247eff` (4.4:1) |

Changed from the draft: light `bg` `#eef2f9` → `#f5f5f5`; light `accent` `#0d56e8` → `#005adc`; light `text` `#111722` → `#333333`; dark `accent` `#0d56e8` → `#005adc`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Microsoft YaHei", "PingFang SC", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the orange glow is too strong on the grey page; the dark variant (the site has none).
