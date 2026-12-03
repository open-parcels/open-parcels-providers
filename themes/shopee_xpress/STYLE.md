# Shopee Xpress: style brief

Looked at https://spx.co.id/id in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/shopee_xpress.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Clean e-commerce-style logistics site (SPX Express, Shopee's courier in Indonesia; redirects to /id): a white header with the orange italic SPX EXPRESS logo, small dark nav with chevrons (Home active in orange), language switch and an orange pill 'Login'; a plain fraud-warning line; a hero banner area that stayed blank (its WebP banners from deo.shopeemobile.com did not load in LibreWolf); then a wide tracking bar — white input with a 2px orange frame, a big orange 'Lacak' button and a soft orange glow — and three pale grey rounded action cards with dark round arrow icons. Minimal, white, orange. No cookie banner.

## 2. Colour roles

- Shopee orange `#ee4d2d`: logo, active nav item, Login pill and Lacak button (white labels), the tracking input frame and its glow.
- Charcoal `#303844`: headings and card titles, the round arrow icons; grey `#7e8692` secondary text.
- Backgrounds: white `#ffffff`, cards and footer pale grey `#f5f6f9`.
- Link blue `#3274f7` for 'Learn More' links further down.

## 3. Typography

- Families: 'ShopeeFont' for display headings, Roboto/system for the rest. Stack: `ShopeeFont, Roboto, "Segoe UI", Helvetica, Arial, sans-serif`.
- Section h2 32px / 38px weight 600 (ShopeeFont); card titles 22px / 24px weight 500; tracking input 24px; nav 14px; Login 14px weight 500.
- Title case in cards, sentence case elsewhere.

## 4. Shape and spacing

- Cards 12px radius, tracking bar ~8px, Login a full pill (33px); round arrow icons.
- Header 64px with a hairline; content 1244px (178–1422px).
- Low density, lots of white.

## 5. Components

- Header: logo, nav dropdowns (Pengiriman, Layanan, Bergabung dengan SPX, Pusat Bantuan), language, orange Login pill.
- Tracking bar with orange frame and button.
- Action cards: 'Kirimkan Paket Kamu', 'Cek Ongkos Kirim', 'Temukan Service Point' with subtitles.
- 'Bergabung dengan SPX Express' section with Daftar links.

## 6. Imagery and icons

Promotional banners (not loaded in the shot); small round dark icons; the orange italic wordmark.

## 7. Theme mapping

- `accent` = Shopee orange `#ee4d2d`; light variant darkened just enough for white labels (white on `#ee4d2d` is 3.6:1), as on the site's white-on-orange buttons.
- Second colour: charcoal `#303844` for the glow and reached route.
- `bg`/panels white, `text` `#303844`, muted `#626a76`.
- Dark variant: charcoal-black `#14171c` with `#20252c` panels, the full orange with a near-black label.
- Radius 12px; ShopeeFont/Roboto stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#303844` (11.8:1) | `#626a76` (5.5:1) | `#dd3311` / `#ffffff` (4.6:1) | `#bc2b0e` (6.0:1) | `#bc2b0e` (6.0:1) |
| dark | `#14171c` | `#20252c` | `#f5f6f9` (14.8:1) | `#a4a6a9` (6.5:1) | `#ee4d2d` / `#111111` (5.2:1) | `#f16d53` (5.4:1) | `#f3856f` (6.4:1) |

Changed from the draft: light `bg` `#fefaf9` → `#ffffff`; light `accent` `#ee4d2d` → `#dd3311`; light `text` `#221411` → `#303844`; dark `bg` `#1c100d` → `#14171c`; dark `text` `#f6f4f3` → `#f5f6f9`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `ShopeeFont, Roboto, "Segoe UI", Helvetica, Arial, sans-serif`; `radius` `4px` → `12px`.
Contrast adjustments: light accent #ee4d2d -> #dd3311 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the hero banners did not load, so the page's imagery is not in the shot; the darkened light orange; the dark variant, which the site does not have.
