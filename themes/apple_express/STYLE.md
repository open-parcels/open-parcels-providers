# Apple Express: style brief

Looked at https://www.appleexpress.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/apple_express.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Dark-looking, corporate and dated: a full-screen photo of blue glass skyscrapers with a plane, a red logo badge hanging from the top edge, a thin grey nav bar, a translucent royal-blue band with white headline, a white translucent band with a red link, and a thin grey footer bar. Calm, very few elements, square shapes.

## 2. Colour roles

- Brand/primary: Apple Express red `#c8002e` (logo badge, Track/Login tab, link text; ~5%).
- Secondary: royal blue (translucent band over the photo, about `#0a3d8f`; ~25% of the screen with the sky).
- Neutrals: nav and footer bar grey `#595959` with white text; white translucent band.
- Text: white on blue/grey bars; body `#0a0a0a` on white pages; red `#c8002e` arrow link.

## 3. Typography

- Family: Lato (Google Fonts); substitute `Lato, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Headline ~30px weight 700 white; nav 16px weight 700, capitalised; body 16px/24px.
- Nav uses `text-transform: capitalize`.

## 4. Shape and spacing

- Everything square (0px radius): badge, bars, tabs.
- No shadows; thin vertical dividers between nav items.
- Content width ~1170px; very sparse homepage.

## 5. Components

- Logo: red rectangular badge flush with the top of the page.
- Nav: grey bar with white bold items separated by thin lines.
- Track/Login: small red tab on the right edge with two white links.
- Bands: translucent blue (headline) and white (red link with a small triangle bullet).
- Footer: thin grey bar with copyright and language switch.

## 6. Imagery and icons

One full-bleed photo of glass towers and a plane; no icons except a small arrow bullet. Large colour blocks: red badge and the blue band.

## 7. Theme mapping

- `accent` = red `#c8002e` with white labels (6.0:1).
- `bg`/panels white, `text` `#0a0a0a`, `muted` the bar grey `#595959` (7.0:1).
- Second colour: band blue `#0a3d8f` for the glow and the reached map route.
- Dark variant: deep navy page derived from the blue band (the site reads dark blue), red accent kept.
- Radius 0px, as the site.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0a0a0a` (19.8:1) | `#595959` (7.0:1) | `#c8002e` / `#ffffff` (6.0:1) | `#a40026` (8.1:1) |
| dark | `#0b111c` | `#141e32` | `#f3f4f7` (17.2:1) | `#9fa2a8` (6.5:1) | `#c8002e` / `#ffffff` (6.0:1) | `#ff1047` (4.3:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#d71920` → `#c8002e`; light `text` `#221111` → `#0a0a0a`; dark `bg` `#1c0d0e` → `#0b111c`; dark `accent` `#d71920` → `#c8002e`; dark `text` `#f6f3f3` → `#f3f4f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Lato, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the band blue is read from a translucent overlay; a designer may want a slightly brighter blue.
