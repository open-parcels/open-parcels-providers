# Amazon Shipping: style brief

Looked at https://shipping.amazon.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/amazon_shipping.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, clean B2B marketing page: a thin near-black utility bar, a white main nav, then a full-bleed dark photo hero (a blue Rivian van on a green field) with big white bold headline and two buttons. Confident and calm, with one clear blue action colour.

## 2. Colour roles

- Brand/primary: action blue `#0578ff` (Get started buttons, logo "shipping" word; ~1–2%).
- Secondary: Amazon smile orange `#ff9900` is implied by the brand; the page itself shows blue + dark.
- Backgrounds: white `#ffffff` (~35%), utility bar `#161d26`, hero overlay dark `#0f141a` (~63% incl. photo), chat chips `#edf8ff`.
- Text: headings and body `#161d26`, muted `#565959`, links `#2162a1`; white on the hero.
- Footer `#f5f3ef` with `#232f3e` text.

## 3. Typography

- Family: Ember Modern Display (proprietary); substitute `"Amazon Ember", Arial, "Helvetica Neue", sans-serif`.
- Body 18px/27px; nav 16px weight 700; H1 68px weight 700 with tight 0.9 line height; H2 32px weight 700.
- Sentence case for nav and buttons.

## 4. Shape and spacing

- Buttons 5px radius; filled blue primary and a 1px white outline secondary on the hero.
- No visible cards on the first screen; the chat panel is a white card with ~12px radius and a soft shadow.
- Wide content (~1500px), generous spacing around the centred intro text.

## 5. Components

- Utility bar: Help, Login, region selector in white on `#161d26`.
- Main nav: logo left, five text items with chevrons, right a text link "Track your package" and a blue "Get started" button.
- Hero buttons: blue fill + white outline "Learn more".
- Chat widget: floating blue pill "Chat" and a white suggestion panel with light-blue chips.

## 6. Imagery and icons

Large aerial/lifestyle photography, dark-tinted for text contrast. Simple line icons in the nav (user, globe). No large flat brand-colour blocks.

## 7. Theme mapping

- `accent` = action blue; `#0578ff` gives white labels only 4.2:1, so the light accent is darkened slightly by the builder (see adjustments) while keeping the hue.
- `bg`/panels white, `text` `#161d26`, `muted` `#565959`.
- Second colour: Amazon orange `#ff9900` for the glow and reached map route.
- Dark variant: hero/utility darks `#0f141a` page and `#161d26` panels, white text.
- Radius 5px from the buttons.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#161d26` (17.0:1) | `#565959` (7.1:1) | `#006ff0` / `#ffffff` (4.6:1) | `#005ecc` (6.0:1) |
| dark | `#0f141a` | `#161d26` | `#ffffff` (18.5:1) | `#a9aaad` (7.3:1) | `#006ff0` / `#ffffff` (4.6:1) | `#3894ff` (5.5:1) |

Changed from the draft: light `bg` `#f8fbfe` → `#ffffff`; light `accent` `#1f6feb` → `#006ff0`; light `text` `#111822` → `#161d26`; dark `bg` `#0d131c` → `#0f141a`; dark `accent` `#1f6feb` → `#006ff0`; dark `text` `#f3f4f6` → `#ffffff`; `font` `"Amazon Ember", Arial, sans-serif` → `"Amazon Ember Display", "Amazon Ember", Arial, "Helvetica Neue", sans-serif`; `radius` `4px` → `5px`.
Contrast adjustments: light accent #0578ff -> #006ff0 so the #ffffff label reaches 4.5:1; dark accent #0578ff -> #006ff0 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darkened blue against the site's brighter `#0578ff`; orange as the second colour although the page itself barely shows it.
