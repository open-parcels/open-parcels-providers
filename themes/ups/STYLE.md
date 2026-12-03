# UPS: style brief

Looked at https://www.ups.com/us/en/home in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/ups.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

The UPS site (redirects to /us/en/home; earlier runs got 'Access denied', this time it loaded): a gold announcement strip ('IEEPA Tariff Refunds'), a light grey utility row (location pin, Service Alerts with a red badge, 'United States – English', Support, all underlined), a white header with the brown-and-gold UPS shield, dark nav (Shipping, Tracking, Products & Services…), a search icon and a gold pill 'Log In ›'; then a sweeping brown wave behind a large white rounded 'Tracking' card (3D pin icon, bordered input, gold pill 'Track ›', 'Get Help' link and three blue icon links: Set Up Alerts, Change Delivery, Get Support) and two smaller white cards (Shipping, How Can We Help You?) with 3D gold-and-brown icons. The OneTrust consent box (white, two gold pills and an outlined blue pill) sits on top and dims the page.

## 2. Colour roles

- UPS gold `#ffc400`: Log In and Track pills and cookie buttons (dark labels), the announcement strip (~7%), logo gold `#ffbe00`.
- UPS brown `#351c15`: the wave behind the hero, the footer (`#bfb8af` text on it), logo brown `#330000`.
- Link blue `#0662bb`: Sign Up outline, 'Get Help', icon links, cookie settings.
- Text: `#121212` near-black (most text), warm grey `#5f5753` secondary and input borders.
- Backgrounds: white header and cards, warm light grey `#f2f1ef` page sections (~70% of the area).

## 3. Typography

- Family: 'roboto' webfont (with Tahoma/Helvetica fallbacks). Stack: `Roboto, Tahoma, Helvetica, Arial, sans-serif`.
- 'Tracking' 48px regular; carousel h2 40px / 48px weight 400; card titles 24px; nav 16px weight 500; utility 14px; body 16px / 24px.
- Title case in navigation and cards.

## 4. Shape and spacing

- Rounded: cards 16px, pills 32–40px, input 4px; soft card shadows.
- Strip 40px, utility row 56px, header 108px with a faint shadow; content 1392px (104–1496px).
- Medium-low density, large cards.

## 5. Components

- Gold announcement strip; utility row with underlined links; header with shield, nav, search, gold Log In pill.
- Tracking card: icon + title, bordered input, gold Track pill, help link, three blue icon actions.
- Side cards with 3D icons and an expand glyph.
- Consent box with gold and outlined pills.

## 6. Imagery and icons

Glossy 3D icons in gold and brown; seasonal illustrated banners below; the shield logo.

## 7. Theme mapping

- `accent` = UPS gold `#ffc400` with near-black `#121212` labels (about 12:1), exactly as the Log In and Track pills.
- Second colour: UPS brown `#351c15` for the glow and reached route.
- `bg`/panels white, `text` `#121212`, muted the site's warm grey `#5f5753`.
- Light `accent-hover` and `focus` become a dark gold, since gold cannot be read as text on white.
- Dark variant: brown-black `#1a1210` with `#271c18` panels from the brown, the same gold with dark labels.
- Radius 16px; Roboto stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#121212` (18.7:1) | `#5f5753` (7.1:1) | `#ffc400` / `#121212` (11.7:1) | `#967000` (4.6:1) | `#b98c00` (3.1:1) |
| dark | `#1a1210` | `#271c18` | `#f2f1ef` (15.0:1) | `#a4a19f` (6.6:1) | `#ffc400` / `#121212` (11.7:1) | `#ffcb1f` (11.2:1) | `#ffd547` (12.0:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `accent` `#ffb500` → `#ffc400`; light `text` `#221d11` → `#121212`; dark `bg` `#1c170d` → `#1a1210`; dark `accent` `#ffb500` → `#ffc400`; dark `text` `#f6f5f3` → `#f2f1ef`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, Tahoma, Helvetica, Arial, sans-serif`; `radius` `24px` → `16px`.
Contrast adjustments: light accent-hover #e6b000 -> #967000 (4.5:1 as text on page and panel).

Still to judge by eye: the site's links are blue `#0662bb`, which the theme does not use (links follow the dark gold); the brown reached route on the dark map; the dark variant, which the site does not have.
