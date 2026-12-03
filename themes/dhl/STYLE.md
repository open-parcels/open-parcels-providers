# DHL: style brief

Looked at https://www.dhl.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/dhl.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

DHL's global site (redirected to /de-de/home.html from Germany): the iconic postal yellow `#ffcc00` header band with the red italic DHL wordmark, a white second nav row, and a wide photo hero (courier in red-and-yellow cap behind ivy) with a white tracking field and a red "Verfolgen" button; three white service cards with red pictograms overlap the photo's bottom. A grey country-selection bar sits on top. The screenshot is dimmed by the cookie consent overlay (dark grey `#333333` panel with red buttons).

## 2. Colour roles

- Brand: DHL yellow `#ffcc00` (header band, ~19% of the first screen; yellow corner flag on the active card) and DHL red `#d40511` (logo, all buttons, pictograms, outlined buttons; ~6%).
- Backgrounds: white `#ffffff`; light grey `#f5f5f5`/`#f2f2f2` for the country bar and sections; cookie panel `#333333`.
- Grey scale from the site's tokens: `#ebebeb`, `#e5e5e5`, `#cccccc`, `#b2b2b2`, `#8c8c8c`, `#666666`, `#333333`.
- Text: black `#000000` headings/nav; grey `#666666` card body; white on red/photo.
- Borders: red 1px on outlined buttons; cards borderless with soft shadow.

## 3. Typography

- Family: Delivery (DHL's corporate face, webfont) with Verdana fallback. Stack: `Delivery, Verdana, "Segoe UI", Arial, sans-serif`.
- Hero h2 24px/26.4px weight 700 white with shadow; card titles 20px/28px weight 700; nav 14px weight 400; buttons 16px weight 700; body 16px/22.4px.
- Sentence case; no uppercase except the logo.

## 4. Shape and spacing

- Buttons and tracking input ~8–12px radius (computed 12px on buttons); cards ~6px with a folded yellow corner; hero image ~8px corners; cookie buttons square.
- Yellow header 64px, nav row 62px, country bar 84px. Content width ~1200px (200–1400px). Medium density.

## 5. Components

- Country bar: flag, "Sie sind in Deutschland", red filled and red outlined buttons.
- Yellow header: logo left; country, language and search right.
- Nav row: Sendungsverfolgung, Versand, Logistikservices für Unternehmen, Kundenservice; "Anmeldung am Kundenportal" right.
- Tracking: white input with a joined red "Verfolgen" button on the hero.
- Three service cards with red line pictograms (calendar, document, buildings).
- Cookie panel: charcoal with red buttons.

## 6. Imagery and icons

Warm photography of couriers in red/yellow uniforms; bold red pictograms; the speed-line wordmark.

## 7. Theme mapping

- `accent` = DHL red `#d40511` with white labels (about 5.9:1), as on every DHL button.
- Second colour: DHL yellow `#ffcc00` for the glow and reached route.
- `bg`/panels white, `text` black, muted `#666666`.
- Dark variant: neutral `#121212` with `#1f1f1f` panels, same red.
- Radius 8px; Delivery stack (falls back to Verdana).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#666666` (5.7:1) | `#d40511` / `#ffffff` (5.5:1) | `#b1040e` (7.3:1) |
| dark | `#121212` | `#1f1f1f` | `#f6f3f3` (17.0:1) | `#a4a2a2` (6.5:1) | `#d40511` / `#ffffff` (5.5:1) | `#fa2733` (4.2:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `text` `#221112` → `#000000`; dark `bg` `#1c0d0e` → `#121212`; `font` `"Frutiger", "Segoe UI", "Helvetica Neue", Arial, sans-serif` → `Delivery, Verdana, "Segoe UI", Arial, sans-serif`; `radius` `4px` → `8px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the yellow header band is the strongest brand cue and the theme only uses yellow for glow/route; a designer may want a yellow top bar or a yellow light background tint.
