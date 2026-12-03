# Sunyou: style brief

Looked at https://www.sypost.net/en_us in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/sunyou.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Single-purpose tracking portal of Shenzhen Sunyou Logistics ('SYTRACK'; redirects to /en_us): a thin white header with the blue-and-green SYTRACK logo, Home, English and an outlined 'Login' box; the rest of the first screen is a royal-blue banner image with thin light-blue line drawings of a city skyline, a hot-air balloon and a plane, a bold-then-light white headline 'Fast, Convenient / Safe, Reliable', and a wide white tracking textarea joined to a bright green 'Track Packages' button. An orange third-party ad (HuoPan.com) floats over the left edge. Square, blue and green. No cookie banner.

## 2. Colour roles

- Royal blue `#0332ca`: the banner background (sampled from Banner-02.jpg, it is an image, not a CSS colour), ~85% of the first screen.
- Bright green `#1bb700` / `#1cb701`: the 'Track Packages' button (white label), the logo dots and the active slider dot.
- Light-blue line art in the banner; white header.
- Text: `#333333` body, `#555555` header links and Login, `#666666` placeholder; white on blue.

## 3. Typography

- Family: Roboto / Helvetica Neue with Chinese fallbacks (PingFang SC, Microsoft YaHei); the banner headline is part of the image style, bold + light DIN-like.
- Headline ~48px bold / light; button 20px; header 14px; body 14px / 28px.
- Title case in the headline.

## 4. Shape and spacing

- Fully square: tracking field, button and Login box have 0 radius; the Login box is a 1px outline.
- Header 72px; banner full width, content 1100px (200–1410px).
- Very low density: one tracking form.

## 5. Components

- Header: logo, Home, language, outlined Login.
- Banner slider with headline, multi-line tracking field with a clear ×, green button, two dots.
- Floating ad box on the left (not part of the brand).

## 6. Imagery and icons

Flat blue illustration with thin light-blue outlines (skyline, plane, ship, truck); the SYTRACK wordmark.

## 7. Theme mapping

- `accent` = banner blue `#0332ca` with white labels (about 8.6:1).
- Second colour: tracking-button green `#1bb700` for the glow and reached route.
- `bg`/panels white, `text` `#333333`, muted `#555555`.
- Dark variant: navy `#07112e` with `#101d45` panels; accent lightened to `#2f5cf0` for the dark page.
- Radius 0 (the site is square); Roboto stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#555555` (7.5:1) | `#0332ca` / `#ffffff` (9.1:1) | `#0229a7` (11.2:1) | `#0229a7` (11.2:1) |
| dark | `#07112e` | `#101d45` | `#f2f4fb` (15.3:1) | `#9da2b1` (6.6:1) | `#2f5cf0` / `#ffffff` (5.4:1) | `#5b7ef2` (4.6:1) | `#7290f5` (5.6:1) |

Changed from the draft: light `bg` `#f8f9ff` → `#ffffff`; light `accent` `#1446ff` → `#0332ca`; light `text` `#111422` → `#333333`; dark `bg` `#0d101c` → `#07112e`; dark `accent` `#1446ff` → `#2f5cf0`; dark `text` `#f3f4f6` → `#f2f4fb`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Helvetica Neue", Helvetica, Tahoma, Arial, "PingFang SC", "Microsoft YaHei", sans-serif`.
Contrast adjustments: dark accent-hover #426af2 -> #5b7ef2 (4.5:1 as text on page and panel).

Still to judge by eye: the blue was sampled from the banner image, not read from CSS; the green button is the only interactive colour on the site but the theme uses blue for buttons; the dark variant, which the site does not have.
