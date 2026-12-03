# OnTrac: style brief

Looked at https://www.ontrac.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ontrac.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Minimal, editorial US regional carrier: an almost empty white page with the black "OnTrac" wordmark (red T-bar), small uppercase nav and a red pill "TRACK YOUR PACKAGE" button top right, then a gigantic black grotesque headline centred on white ("We've Announced Some Ground-Breaking News."). Lots of white space; red is used only for CTAs and small accents. A centred cookie dialog with a dark scrim covers the screenshot.

## 2. Colour roles

- Brand/primary: OnTrac red `#d22730` (`--bs-primary`; pill CTAs, cookie Accept, outlined Customize, "NEW"/"FOLLOW US" labels, logo T-bar, chat button); ~3%.
- Secondary: ink black `#101820` (`--bs-black`; logo, headlines, nav).
- Backgrounds: white dominant; Bootstrap greys `#f8f9fa`/`#e9ecef` for light sections.
- Text: `#101820` headings and body; `#212121` copy; muted ~`#5f6670` (Bootstrap gray `#6c757d` region).
- Borders: inputs 1px `#e0e0e0`, 40px rounded; outlined button 2px red.

## 3. Typography

- Family: OnTrac-Regular (custom neo-grotesque). Stack: `"OnTrac-Regular", "Helvetica Neue", "Segoe UI", Arial, sans-serif`.
- h1 90px weight 500, line-height 108px, Capitalized; h2 80px/88px weight 500; sub-heads 56px; body 24px / 36px (large); nav 13px UPPERCASE; buttons 14–16px weight 700 UPPERCASE.
- Big light-weight display type is the signature.

## 4. Shape and spacing

- Pill buttons (50px radius) for CTAs; inputs 40px rounded; cookie buttons 2px square-ish.
- Header 80px, white, no border/shadow; content centred, huge headlines; very airy.

## 5. Components

- Header: logo left, uppercase nav (Support, Explore Delivery Solutions ▾, Provide Delivery Services ▾, Community Impact, Knowledge Center), red pill Track button right.
- Hero: centred display headline with a sub-line.
- Tracking: rounded input with red pill "TRACK YOUR PACKAGE" button.
- Floating round red chat button with the OnTrac smile icon.

## 6. Imagery and icons

Sparse: product/vehicle photography and soft 3D blobs; the smile-arrow brand icon.

## 7. Theme mapping

- `accent` = OnTrac red `#d22730` with white labels (~5:1), as on the pills.
- `bg`/panels white, `text` `#101820`, muted `#5f6670`.
- Second colour: ink `#101820` for the glow and reached route.
- Dark variant: ink-black `#0b1016` with `#161d26` panels.
- Radius 50px from the pill buttons; OnTrac stack (proprietary face not bundled).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#101820` (17.9:1) | `#5f6670` (5.8:1) | `#d22730` / `#ffffff` (5.2:1) | `#b42129` (6.6:1) |
| dark | `#0b1016` | `#161d26` | `#f6f3f3` (17.3:1) | `#a1a1a3` (6.6:1) | `#d22730` / `#ffffff` (5.2:1) | `#e15f66` (4.9:1) |

Changed from the draft: light `bg` `#f8f2f3` → `#ffffff`; light `text` `#221112` → `#101820`; dark `bg` `#1c0d0e` → `#0b1016`; `font` `"Helvetica Neue", Helvetica, Arial, sans-serif` → `"OnTrac-Regular", "Helvetica Neue", "Segoe UI", Arial, sans-serif`; `radius` `24px` → `50px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: a 50px radius rounds every panel into a capsule; consider capping it for cards; the cookie scrim greyed the screenshot; the dark variant, which the site does not have.
