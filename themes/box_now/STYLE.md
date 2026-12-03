# BOX NOW: style brief

Looked at https://boxnow.gr/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/box_now.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, playful and graphic: a warm beige page, a square lime-green logo block, an outlined boxed nav, a lime banner with polaroid photos and hand-drawn purple doodles, then an outlined tracking box beside a deep-purple "send to Europe" panel. Youthful, bold, structured by thin purple lines.

## 2. Colour roles

- Brand: deep purple `#260563` (all headings, text, borders, primary buttons; panel `#31006f` ~9%).
- Secondary: BOX NOW lime green (logo block and banner, `#55d43b`-ish; footer `#6cd04e`).
- Accents: soft pinks `#f1bfdf` and `#f9dbeb` (secondary buttons, card fills).
- Backgrounds: beige page `#ecece2`, white boxes.
- Text: headings and labels `#260563`, body grey-violet `#7d7986`, links purple underlined.

## 3. Typography

- Family: Rubik (Google Fonts) plus a custom `boxnow` handwritten display font in banners; substitute `Rubik, "Segoe UI", system-ui, Arial, sans-serif`.
- H2 36px weight 700; box heading 28px weight 500; nav 20px weight 500; body 16px/24px.
- Sentence case (Greek).

## 4. Shape and spacing

- Completely square: 0px radius on buttons, inputs, boxes, nav cells.
- 1px purple borders outline the nav cells, the tracking box and the input.
- No shadows; content width ~1100px; medium density.

## 5. Components

- Header: lime logo square on the left; nav as a row of bordered cells with chevrons; GR/EN language cells top right.
- Tracking box: white, purple outline, input with purple border and a solid purple "Εντοπισμός" button with white label.
- Send panel: solid purple block with white text, white select and a pink button with purple label and paper-plane icon.
- Floating chat mascot at the bottom right.

## 6. Imagery and icons

Polaroid-style photos of European landmarks with BOX NOW parcels, hand-drawn purple arrows and dots; cartoon mascot avatar. Large lime and purple colour blocks.

## 7. Theme mapping

- `accent` = purple `#260563` with white labels (15:1), as the site's main buttons; in dark mode the accent becomes lime `#6cd04e` with deep-purple labels.
- `bg` = beige `#ecece2`, panels white, `text` purple `#260563`; body grey `#7d7986` is too light on beige, so `muted` is a darker `#5f5a6b`.
- Second colour: lime green for the glow and the reached map route.
- Dark variant: very deep purple page `#120330`, panels `#1f0a4a`.
- Radius 0px. The draft had green as accent and a near-white page; it now follows the site's purple-on-beige.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ecece2` | `#ffffff` | `#260563` (13.8:1) | `#5f5a6b` (5.6:1) | `#260563` / `#ffffff` (16.4:1) | `#190341` (15.6:1) |
| dark | `#120330` | `#1f0a4a` | `#ffffff` (19.4:1) | `#aaa4b4` (7.2:1) | `#6cd04e` / `#120330` (10.0:1) | `#9bdf86` (11.1:1) |

Changed from the draft: light `bg` `#f9fdfa` → `#ecece2`; light `accent` `#2bb24c` → `#260563`; light `text` `#112215` → `#260563`; dark `bg` `#0d1c11` → `#120330`; dark `accent` `#2bb24c` → `#6cd04e`; dark `text` `#f3f6f4` → `#ffffff`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Rubik, "Segoe UI", system-ui, Arial, sans-serif`; `radius` `12px` → `0px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: lime vs purple as the light accent; the pink secondary colour has no token.
