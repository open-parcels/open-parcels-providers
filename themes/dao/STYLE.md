# DAO: style brief

Looked at https://www.dao.as/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/dao.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Danish parcel and letter distributor (www.dao.as redirects to dao.as). Big and blunt: the left two-thirds of the first screen is a solid signal-red `#e30613` panel with a huge white rounded lowercase "dao" wordmark, a white intro line and a Privat/Erhverv toggle (white speech-bubble tab); the right third is a photo of a courier in a red dao jacket at mailboxes. Below, a light grey `#efefef` band with four equal columns, each with a round red arrow button and a heavy black heading (Send med dao, Find din pakke, Find daoSHOP, Hjælp & kontakt). The screenshot is dimmed by the cookie consent dialog (70% black overlay).

## 2. Colour roles

- Brand/primary: dao red `#e30613`: hero panel (~74% of the first screen's measured area before overlay), round arrow buttons, footer background, red jacket.
- Secondary: near-black `#222222` text and black `#000000` headings.
- Backgrounds: light grey `#efefef` body, white `#ffffff` cards/toggle tab, `#f6f6f6` footer-ish panels.
- Text: `#222222` body, `#444444` secondary, black headings; white on red.
- The green `#2c622c` and `#234923` belong to the third-party cookie dialog, not the brand.
- Borders: grey `#888888` on the dialog's outlined button; columns separated by thin light lines.

## 3. Typography

- Family: Mulish (webfont) everywhere. Stack: `Mulish, "Open Sans", "Segoe UI", Arial, sans-serif`.
- Section headings 40px weight 700, tight line-height 40px; hero intro ~26px weight 400 white; toggle labels ~30px weight 700; body 16px/24px; dialog buttons 15px weight 700 UPPERCASE.
- Sentence case for headings; lowercase brand wordmark.

## 4. Shape and spacing

- Rounded but chunky: toggle tab ~12px radius with a speech-bubble tail; round 60px arrow buttons; cards square-edged columns; dialog buttons 3px.
- No header bar: the wordmark sits in the hero. Content width ~1240px (180–1420px). Large type, low density.

## 5. Components

- Hero: wordmark, intro text, Privat/Erhverv segmented toggle (selected tab white with red text, unselected white text).
- Four action columns with red circular arrow buttons and big headings.
- Footer: red with white text.
- Tracking lives behind "Find din pakke".

## 6. Imagery and icons

Real photography of couriers in red dao uniforms; simple white arrow icons in red circles; the rounded lowercase wordmark.

## 7. Theme mapping

- `accent` = dao red `#e30613` with white labels (about 4.6:1).
- `bg` light grey `#efefef` with white panels, `text` `#222222`, muted `#5c5c5c`.
- Second colour: near-black `#222222` for the glow and reached route.
- Dark variant: warm near-black `#151213` with `#221d1e` panels, same red.
- Radius 12px from the toggle tab; Mulish stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#efefef` | `#ffffff` | `#222222` (13.8:1) | `#5c5c5c` (5.8:1) | `#e30613` / `#ffffff` (4.9:1) | `#c00510` (5.6:1) |
| dark | `#151213` | `#221d1e` | `#f7f3f3` (16.9:1) | `#a6a2a2` (6.6:1) | `#e30613` / `#ffffff` (4.9:1) | `#fa3742` (4.5:1) |

Changed from the draft: light `bg` `#f1f3fd` → `#efefef`; light `accent` `#3f58e0` → `#e30613`; light `text` `#111322` → `#222222`; dark `bg` `#0d0f1c` → `#151213`; dark `accent` `#3f58e0` → `#e30613`; dark `text` `#f3f4f6` → `#f7f3f3`; `font` `"Helvetica Neue", Helvetica, Arial, sans-serif` → `Mulish, "Open Sans", "Segoe UI", Arial, sans-serif`; `radius` `8px` → `12px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the red hero is the brand's strongest element and the theme only uses red for accents; the grey page background vs white; the dark variant.
