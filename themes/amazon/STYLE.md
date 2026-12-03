# Amazon: style brief

Looked at https://www.amazon.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/amazon.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light and very busy retail: dark navy header bar with a full-width search field, a slim second navy nav, then a wall of photo cards on coloured seasonal backgrounds (a green holiday band in December) and product rows. Functional, dense, utilitarian.

## 2. Colour roles

- Brand: navy header `#131921` (~11%), sub-nav `#232f3e`; orange `#ff9900` in the smile logo.
- Primary action: yellow `#ffd814` buttons ("Change Address", Add to cart) with black labels; search button orange `#febd69` normally (seasonal magenta `#a9176f` in the shot).
- Backgrounds: white `#ffffff` (~63%), seasonal band green `#4c9b7e`/`#085749` (~33%, campaign colour, not brand), light grey `#f0f2f2`/`#e6e6e6`.
- Text: `#0f1111` body, muted `#565959`, links `#2162a1`, price-cut red `#cc0c39`.

## 3. Typography

- Family: Amazon Ember (proprietary); substitute `Arial, "Helvetica Neue", sans-serif`.
- Body 14px/20px; card titles 24px weight 700 (line 32px); header labels 12–14px with a bold second line.
- Sentence case throughout; prices in a superscript style.

## 4. Shape and spacing

- Inputs 8px (search field), cards and image tiles ~8px, yellow buttons fully rounded pills (100px).
- Header flat, no shadow; cards on coloured bands have no border; product cards white with a tiny radius.
- Very dense: content spans the full 1500px width with small 10–20px gutters.

## 5. Components

- Header: logo, "Deliver to" location, wide search with category dropdown and a square search button, language, account, returns, cart.
- Buttons: yellow pill primary with black label; white pill secondary with grey border ("Dismiss").
- Cards: tall image cards with white bold headline text over photos; product tiles with price.
- Popover: white with a small arrow and soft shadow (delivery location).

## 6. Imagery and icons

Lifestyle and product photography everywhere; seasonal artwork bands. Icons are simple filled glyphs (location pin, cart). Large colour blocks come from campaigns, not the brand.

## 7. Theme mapping

- `accent` = Amazon button yellow `#ffd814` with `#0f1111` labels (13.5:1), as the site's main buttons.
- `bg` and panels white, `text` `#0f1111`, `muted` `#565959`, `focus` link blue `#2162a1`.
- Second colour: smile orange `#ff9900` for the glow and the reached map route.
- Dark variant: the header navy `#131921` as page and `#232f3e` (sub-nav) as panels; white text; yellow accent with black label.
- Radius 8px from the search field and cards. The draft used orange `#ff9900` as the accent; the site's real action colour is yellow, so accent moved to yellow and orange became the second colour.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0f1111` (18.9:1) | `#565959` (7.1:1) | `#ffd814` / `#0f1111` (13.6:1) | `#2162a1` (6.3:1) |
| dark | `#131921` | `#232f3e` | `#ffffff` (17.7:1) | `#aaacaf` (6.0:1) | `#ffd814` / `#0f1111` (13.6:1) | `#ffe45b` (10.7:1) |

Changed from the draft: light `bg` `#fffcf7` → `#ffffff`; light `accent` `#ff9900` → `#ffd814`; light `text` `#221b11` → `#0f1111`; dark `bg` `#1c160d` → `#131921`; dark `accent` `#ff9900` → `#ffd814`; dark `text` `#f6f5f3` → `#ffffff`; `font` `"Amazon Ember", Arial, sans-serif` → `"Amazon Ember", Arial, "Helvetica Neue", sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the owner wants orange (logo) instead of button yellow as accent; the green seasonal band is deliberately ignored.
