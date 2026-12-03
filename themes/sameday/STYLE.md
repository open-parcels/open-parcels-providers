# Sameday: style brief

Looked at https://sameday.ro/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/sameday.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Busy, energetic Romanian courier site in red: a dark-red top bar (`#b21f24`) with Personal / Business (eAWB) tabs (the active one a white tab), corporate links and a bright-red 'Instalează SAMEDAY App' button; a white header with the red faceted SAMEDAY logo, bold black nav with chevrons and 'Login eAWB'; a campaign slider ('Operațiunea Spiriduș' — children in Santa hats, chalk-sketch background) with a red 'Donează din SAMEDAY App' button; then a red gradient tracking card overlapping the slider with a white 'Urmărește colet' button. The cookie bar (white, outlined black buttons and a dark-red 'Acceptă tot') covers the bottom.

## 2. Colour roles

- Brand red: logo `#e92427`, bright buttons `#ff1e23`/`#ed2224`, deep top bar and cookie button `#b21f24` (~5%), darker shades `#af2025`, `#86181b` in the logo.
- The tracking card runs a red-to-dark-red gradient with white text.
- Greys: `#e9e9ed` slider background, `#f2f2f2`/`#f4f4f4` sections, footer `#555555`.
- Text: `#212121`/black headings and nav, white on red.

## 3. Typography

- Family: 'Inter 18pt' (Inter's optical size). Stack: `Inter, "Segoe UI", Roboto, Arial, sans-serif`.
- Section h2 30px / 36px weight 700; tracking h1 24px / 30px weight 700 white; nav 16px weight 600; top bar 13px weight 500; buttons 14–16px weight 700 uppercase.
- Uppercase for CTA buttons, sentence case otherwise.

## 4. Shape and spacing

- Small radii: buttons 2–4px, top tabs 4px top corners, tracking card ~8px; slider dots round.
- Top bar 44px + header 87px with a strong shadow `rgba(0,0,0,0.25) 0 4px 30px`; content 1406px (97–1503px).
- Medium-high density.

## 5. Components

- Red top bar with audience tabs and app button; white header with logo, nav dropdowns, login.
- Slider with headline, red CTA, pill-dot pager.
- Red tracking card with icon, title, text and a white uppercase button.
- Cookie bar with outlined and filled buttons.

## 6. Imagery and icons

Seasonal campaign photography mixed with white chalk-line illustrations; the faceted red 'S' logo; line icons.

## 7. Theme mapping

- `accent` = Sameday red `#e92427` (logo); light variant darkened a touch for white labels to reach 4.5:1, as on the site's white-on-red buttons.
- Second colour: the top bar's dark red `#b21f24` for the glow and reached route.
- `bg`/panels white, `text` `#212121`, muted `#5a5a5a`.
- Dark variant: red-black `#170c0c` with `#261616` panels, same red with white labels.
- Radius 4px; Inter stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#212121` (16.1:1) | `#5a5a5a` (6.9:1) | `#e91a1d` / `#ffffff` (4.5:1) | `#cc1416` (5.7:1) | `#cc1416` (5.7:1) |
| dark | `#170c0c` | `#261616` | `#f4f4f4` (16.2:1) | `#a4a0a0` (6.9:1) | `#e91a1d` / `#ffffff` (4.5:1) | `#ec4044` (4.6:1) | `#ef5b5d` (5.4:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#e30613` → `#e91a1d`; light `text` `#221112` → `#212121`; dark `bg` `#1c0d0e` → `#170c0c`; dark `accent` `#e30613` → `#e91a1d`; dark `text` `#f6f3f3` → `#f4f4f4`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `Inter, "Segoe UI", Roboto, Arial, sans-serif`.
Contrast adjustments: light accent #e92427 -> #e91a1d so the #ffffff label reaches 4.5:1; dark accent #e92427 -> #e91a1d so the #ffffff label reaches 4.5:1; dark accent-hover #e71316 -> #ec4044 (4.5:1 as text on page and panel).

Still to judge by eye: the dark-red top bar is a strong cue without a token; the second colour is another red, so glow and route stay monochrome; the dark variant, which the site does not have.
