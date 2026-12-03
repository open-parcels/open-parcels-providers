# Trunkrs: style brief

Looked at https://trunkrs.nl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/trunkrs.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Fresh, start-up-style Dutch same-day courier: a white header with the green-and-purple Trunkrs logo, simple dark nav with chevrons (Snelle bezorgservice, Klantcases, Trunkrs, Klantenservice), a dark-purple 'Samenwerken' button and an outlined 'Track & Trace' button with a van icon; a split hero with a huge bold dark-purple headline 'Dé marktleider in Fresh & Frozen bezorging', a violet subline, body text and two buttons (mint-green 'Samenwerken' with a purple label, outlined 'Bekijk cases'), beside a rounded photo of a courier in a purple Trunkrs vest handing over a parcel; then a 'Dit doet Trunkrs voor jou' row with a slanted green stroke and four line-icon benefits. Round purple chat bubble. No cookie banner.

## 2. Colour roles

- Trunkrs mint green `#2ce27e`: logo mark, primary hero button (dark-purple label), the slanted stroke.
- Deep purple `#220c4a`: all text and headings, the header 'Samenwerken' button (white label), outlines, footer and chat bubble.
- Violet `#8664ff`: sublines and the Track & Trace label; `#8000ff` for some links.
- Backgrounds: white, pale blue-grey `#f4f7fc` sections.

## 3. Typography

- Family: 'Red Hat Text'. Stack: `"Red Hat Text", "Segoe UI", Roboto, Arial, sans-serif`.
- h1 58px / 76px weight 700 with tight letter-spacing; h2 48px / 68px; h3 32px / 48px; body 24px / 44px in the hero (16px / 29px in nav); buttons 18–20px weight 700.
- Sentence case.

## 4. Shape and spacing

- Buttons 5–8px with 2px borders; hero photo ~24px; round chat bubble.
- Header 96px; content 1264px (144–1408px).
- Low density, very large type.

## 5. Components

- Header: logo, nav, filled purple and outlined buttons.
- Hero: headline, violet subline, copy, green and outlined buttons, rounded photo.
- Benefits row: title with a green slash, four icon + bold title + text blocks.
- Purple chat bubble.

## 6. Imagery and icons

Warm photography of couriers in purple vests; thin dark line icons with green details; the slanted T mark.

## 7. Theme mapping

- `accent` = Trunkrs mint green `#2ce27e` with deep-purple `#220c4a` labels (about 11:1), exactly as the hero button.
- Second colour: violet `#8664ff` for the glow and reached route.
- `bg` white, panels `#f4f7fc`, `text` `#220c4a`, muted `#584a72`.
- Light `accent-hover` and `focus` become a dark green, since mint cannot be read as text on white.
- Dark variant: purple-black `#120624` with `#1e1236` panels, the same green with purple labels.
- Radius 8px; Red Hat Text stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#f4f7fc` | `#220c4a` (16.2:1) | `#584a72` (7.5:1) | `#2ce27e` / `#220c4a` (10.1:1) | `#0e8046` (4.7:1) | `#13a35a` (3.1:1) |
| dark | `#120624` | `#1e1236` | `#f4f7fc` (16.7:1) | `#a3a0ae` (7.0:1) | `#2ce27e` / `#220c4a` (10.1:1) | `#47e68e` (11.1:1) | `#6beba4` (12.0:1) |

Changed from the draft: light `bg` `#f9fefb` → `#ffffff`; light `accent` `#2ee07e` → `#2ce27e`; light `text` `#112219` → `#220c4a`; dark `bg` `#0d1c14` → `#120624`; dark `accent` `#2ee07e` → `#2ce27e`; dark `text` `#f3f6f5` → `#f4f7fc`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `"Red Hat Text", "Segoe UI", Roboto, Arial, sans-serif`; `radius` `6px` → `8px`.
Contrast adjustments: light accent-hover #1ed771 -> #0e8046 (4.5:1 as text on page and panel).

Still to judge by eye: deep purple is as much a brand colour as the green (header button, text); the dark-green links in the light variant; the dark variant, which the site does not have.
