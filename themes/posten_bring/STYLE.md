# Posten: style brief

Looked at https://www.posten.no/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/posten_bring.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Friendly, rounded Norwegian post site: a white header with the red circle 'posten' logo top left and 'Søk', 'Min side', 'Meny' with line icons on the right; a large rounded campaign tile (a video still of people in Santa hats with a red text box 'Meld deg på vår hentekampanje i Posten-appen' and a red play button); a pale-pink rounded link bar ('Sende i Norge', 'Posten på kartet' with arrow icons and red-underlined links); then a big pale-pink tracking section headed 'Vi leverer pakker hver dag' with red parcel illustrations. A red 'Innspill' feedback tab is pinned to the right edge and a dark maroon chat bubble bottom right. The cookie dialog (white and light grey, two red buttons) stays in the middle and dims the page.

## 2. Colour roles

- Brand: Posten red `#e32d22` (logo, cookie buttons, campaign text box, play button, feedback tab, link underlines).
- Deep reds: `#980000` for links in the menu, maroon `#4a1011` for the footer and chat button.
- Tints: pale pink `#ffe3e0` for the link bar, cards and the tracking section (~25% of the first screen); light grey `#f2f2f2` in the cookie dialog; logo second tone `#ffb5af`.
- Text: black `#000000` everywhere; footer text `#d6d6d6` on maroon; white on red.

## 3. Typography

- Family: 'Posten Sans' (Posten's own webfont, a sturdy grotesque with bold display weights). Stack: `"Posten Sans", Arial, sans-serif`.
- Display headline ~56px bold (tracking section), h1 32px / 40px weight 700, h2 20px / 40px; body 20px / 28px (large); buttons 20px weight 500.
- Sentence case; links underlined with a red line.

## 4. Shape and spacing

- Generous rounding: cards and sections 16px, buttons 8px, round chat bubble; the feedback tab has rounded left corners.
- Header ~112px with no bar colour; content 1136px wide (232–1368px).
- Low density, large type and roomy sections.

## 5. Components

- Header: logo, Søk / Min side / Meny with icons.
- Campaign tile: full-bleed video still, red overlay text box, red square play button.
- Link bar: pink rounded strip with arrow icons and underlined links.
- Tracking section: pink rounded panel with a big black headline and 'Spor pakken din her'.
- Buttons: red filled with white labels, 8px radius.
- Footer: maroon with light grey text.

## 6. Imagery and icons

Playful seasonal photography and flat red parcel/letter illustrations with soft shadows; simple black line icons.

## 7. Theme mapping

- `accent` = Posten red `#e32d22`; in the light variant it is darkened just enough (`#d32a20`) for white labels to reach 4.5:1, as on the site's white-on-red buttons.
- Second colour: footer maroon `#4a1011` for the glow and reached route.
- `bg`/panels white, `text` black, muted a warm grey `#5c4a49`.
- Dark variant: maroon-black `#1a0b0b` with `#2a1414` panels, the full red with white labels.
- Radius 16px; Posten Sans stack (falls back to Arial).

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#5c4a49` (8.3:1) | `#d32a20` / `#ffffff` (5.1:1) | `#b4241b` (6.5:1) | `#b4241b` (6.5:1) |
| dark | `#1a0b0b` | `#2a1414` | `#fff1ef` (16.1:1) | `#ad9e9d` (6.9:1) | `#e32d22` / `#ffffff` (4.5:1) | `#e74b41` (4.6:1) | `#eb6961` (5.7:1) |

Changed from the draft: light `bg` `#fef9f8` → `#ffffff`; light `accent` `#e32d22` → `#d32a20`; light `text` `#221211` → `#000000`; dark `bg` `#1c0e0d` → `#1a0b0b`; dark `text` `#f6f3f3` → `#fff1ef`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Posten Sans", Arial, sans-serif`; `radius` `4px` → `16px`.
Contrast adjustments: dark accent-hover #e02f22 -> #e74b41 (4.5:1 as text on page and panel).

Still to judge by eye: the pale-pink `#ffe3e0` section tint is a strong cue that the theme does not use for panels; the slightly darkened light red; the dark variant, which the site does not have.
