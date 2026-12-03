# InPost: style brief

Looked at https://inpost.pl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/inpost.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bright, playful Polish parcel-locker brand: a white header with the yellow-burst InPost logo and grey nav, a yellow utility tab under the header (Znajdź Paczkomat®, Cennik, flags), and a full-width campaign hero (purple Von Halski lottery art with a yellow car) carrying a tracking box with a cartoon-eyes mascot. Everything is square-cornered; yellow and charcoal do all the work. A large cookie modal with yellow borders covers the centre of the screenshot.

## 2. Colour roles

- Brand/primary: InPost yellow `#ffcd00` (logo rays, utility tab "Znajdź Paczkomat®", Accept-all button `#ffcc06`, tracking header, card borders, modal border); ~3–5% of the first screen.
- Secondary: charcoal `#3c3c3c` (nav text, headings, body copy, footer text).
- Backgrounds: white `#ffffff`; footer `#f3f3f3`; greys `#e0e0e0`/`#eeeeee` for secondary buttons.
- Text: headings and body `#3c3c3c`; pure black `#000000` in many labels; muted grey ~`#646464`; white on the dark tracking header.
- Links: `#3d3d3f` underlined; skip links `#2557a7` (accessibility only).
- Campaign colours (not brand): purple/lilac hero art.
- Borders: inputs 2px `#d8d8d8`; yellow 2–3px outlines on cards and buttons below the hero.

## 3. Typography

- Families: Montserrat (body, nav, headings) and Dinamit (InPost's condensed display face for big headings such as "Śledź paczkę" and campaign art). Stack: `Montserrat, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Tracking heading 24px Dinamit weight 600; section h1/h2 20px Montserrat weight 600, line-height 26px; nav 14–16px weight 500; body copy ~16px; buttons 14px weight 500.
- Sentence case for nav; campaign art in heavy condensed caps.

## 4. Shape and spacing

- Square corners everywhere (0px): buttons, inputs, utility tab, cookie buttons; only skip links have 5px.
- Header 104px, white, no shadow; a thin yellow line under it; content width ~1140px centred (logo at x=230); medium density.

## 5. Components

- Header: logo left, nav (Odbieram, Wysyłam, Dla Firm, O InPost, Kontakt, Nagrody, Zakupy, Kupuj z Von Halskim with a pink NOWOŚĆ tag), search icon, login with dropdown.
- Utility tab: yellow box hanging under the header with Paczkomat® finder, Cennik (price list) icon and language flags.
- Tracking: "Śledź paczkę" box with yellow mascot face and a square white input on the hero.
- Below: three columns (Godziny nadań, Wysyłaj wygodnie, Odbieraj i nadawaj bezpiecznie) with yellow-outlined square buttons.
- Footer: light grey `#f3f3f3`.

## 6. Imagery and icons

Heavy campaign illustration and 3D renders; the cartoon-eyes yellow mascot; simple line icons; the InPost yellow ray burst.

## 7. Theme mapping

- `accent` = InPost yellow `#ffcd00` with black labels (~14:1), as on the site's Accept/Paczkomat buttons.
- `bg`/panels white, `text` charcoal `#3c3c3c` (deepened by build only if needed), muted `#646464`.
- Second colour: charcoal `#3c3c3c` for the glow and reached route.
- Dark variant: neutral `#161616` with `#242424` panels, yellow accent with dark label.
- Radius 0px (the site is fully square); Montserrat stack (Dinamit is proprietary and not bundled).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#3c3c3c` (11.0:1) | `#646464` (5.9:1) | `#ffcd00` / `#000000` (14.0:1) | `#b49000` (3.0:1) |
| dark | `#161616` | `#242424` | `#f6f6f3` (16.7:1) | `#a5a5a3` (6.3:1) | `#ffcd00` / `#111111` (12.6:1) | `#ffdb47` (11.4:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `accent` `#ffcb04` → `#ffcd00`; light `text` `#221f11` → `#3c3c3c`; dark `bg` `#1c190d` → `#161616`; dark `accent` `#ffcb04` → `#ffcd00`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Montserrat, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: 0px radius may look harsh in Open Parcels' rounded components; the cookie modal hid most of the hero, so check the yellow proportion; the dark variant, which the site does not have.
