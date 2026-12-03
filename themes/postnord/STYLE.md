# PostNord: style brief

Looked at https://www.postnord.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/postnord.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Corporate Nordic logistics site in navy and blue: a dark navy top bar `#0d234b` with the light-blue 'postnord' wordmark centred, 'postnord.com' site switcher left and Login, English and a blue 'Tracking' pill right; a light grey search row with a pill input and round search button; a thin news ticker ('New E-commerce in the Nordics Autumn Report'); then a full-bleed photo hero (hands packing parcels, dark purple overlay) with a huge white headline 'One Nordic Network', centred light body copy and a white pill 'Request a quote'. The cookie dialog (white, blue pill buttons, double blue frame) sits on top and dims the page.

## 2. Colour roles

- Brand blue `#005d92`: links and nav text, the Tracking pill, all filled buttons (cookie buttons with white labels), outlined buttons and the round search button.
- PostNord light blue `#00a0d6`: the wordmark on navy.
- Navy `#0d234b`: top bar (~6% of the screen).
- Text: `#1e1e1e` headings and body, warm grey-brown `#5e554a` secondary copy, `#2d2013` dark brown for some headings and inputs; white on the photo hero.
- Backgrounds: white, light grey `#f2f2f2` search row and ticker; input borders `#969087`.

## 3. Typography

- Family: 'PostNord Sans' (the company's rounded geometric face). Stack: `"PostNord Sans", "Segoe UI", Arial, sans-serif`.
- Hero h2 80px / 88px weight 700; section h2 40px / 44px; card titles 24px / 26.4px; nav and body 16px / 24px; buttons 16px weight 500 with slight letter-spacing.
- Sentence case.

## 4. Shape and spacing

- Pills: buttons 20–48px radius, search input 48px, round search and chat buttons; photo cards square.
- Top bar 53px, search row ~56px, ticker 36px; full-bleed hero; content up to 1440px.
- Low density, large hero type.

## 5. Components

- Navy top bar with site switcher, centred logo, login, language, Tracking pill.
- Search row: pill input with an outlined round search button.
- News ticker with pager '1 / 2' and close.
- Hero: photo, white headline, body copy, white pill CTA with an arrow.
- Cookie dialog: blue filled pills and an outlined pill.

## 6. Imagery and icons

Close-up photography of parcels and people, overlaid with a dark violet tint; thin line icons; light-blue wordmark.

## 7. Theme mapping

- `accent` = PostNord blue `#005d92` with white labels (about 6.9:1), the button colour on the site.
- Second colour: wordmark light blue `#00a0d6` for the glow and reached route.
- `bg`/panels white, `text` `#1e1e1e`, muted the site's warm grey `#5e554a`.
- Dark variant: the top bar's navy, `#0a1a36` with `#13264a` panels; accent the wordmark light blue `#00a0d6` with a near-black label.
- Radius 20px (cookie buttons; other buttons are full pills); PostNord Sans stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1e1e1e` (16.7:1) | `#5e554a` (7.3:1) | `#005d92` / `#ffffff` (7.0:1) | `#00466e` (10.0:1) | `#00466e` (10.0:1) |
| dark | `#0a1a36` | `#13264a` | `#f2f2f2` (13.7:1) | `#9ea4ae` (6.1:1) | `#00a0d6` / `#111111` (6.3:1) | `#00bfff` (7.3:1) | `#1ec6ff` (7.8:1) |

Changed from the draft: light `bg` `#f7fafc` → `#ffffff`; light `text` `#111c22` → `#1e1e1e`; dark `bg` `#0d161c` → `#0a1a36`; dark `accent` `#005d92` → `#00a0d6`; dark `text` `#f3f5f6` → `#f2f2f2`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"PostNord Sans", "Segoe UI", Arial, sans-serif`.
No colour had to be shifted for contrast.

Still to judge by eye: the navy top bar is a strong cue without a token; whether the dark variant should keep the darker `#005d92` instead of the light wordmark blue; the dark variant, which the site does not have.
