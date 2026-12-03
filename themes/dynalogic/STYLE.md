# Dynalogic: style brief

Looked at https://www.dynalogic.nl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/dynalogic.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Dutch home-delivery specialist for large items (dynalogic.nl redirects to dynalogic.eu). Traditional corporate WordPress look: a slate-blue `#66839c` utility strip with the language picker, a white header with the orange-and-slate DYNALOG!C logo and thin light nav, a pale grey-blue photo hero with a smiling driver and an orange rounded call-out ("KLIK HIER OM JE AAN TE MELDEN ALS CHARTER"), and an orange-bordered "MyDYNALOGIC" track & trace box with a slate button. Below, a recruitment banner with orange chevrons. A Cookiebot dialog is open in the screenshot.

## 2. Colour roles

- Brand: slate blue `#66839c` (utility strip, buttons, headings, ~4% of the screen) and Dynalogic orange `#f0962e`-ish (logo DYNA, the tracking box border, call-out badges, active nav underline, chevrons).
- Backgrounds: white; light grey `#ececec` (review strip, ~6%); pale blue-grey hero photo.
- Text: body `#282828`/`#333333`; nav `#212125`; headings slate `#66839c` (h2 40px, h3 24px); white on slate/orange.
- Inputs: 2px grey `#817f84` borders.
- Others in CSS (Cookiebot/plugins): blue `#4a8eff`, green `#43b85c`, red `#f33039`; not part of the brand.

## 3. Typography

- Family: Open Sans (Light for body/nav, Medium for headings), Roboto fallback. Stack: `"Open Sans", Roboto, "Helvetica Neue", Arial, sans-serif`.
- h2 40px/48.6px weight 400 slate; h3 24px/25px; nav 14px light (weight 100–300) sentence case; utility and banner text UPPERCASE bold; body 16px/21px; buttons 14px.
- Logo uses a heavy rounded display face with an exclamation-mark 'i'.

## 4. Shape and spacing

- Nearly square: buttons 1px radius, inputs 0, cookie buttons ~4px; the orange call-out badge ~12px; tracking box with a 2px orange border, square.
- Utility strip 34px, header ~100px, content width ~1180px (210–1390px). Medium density.

## 5. Components

- Utility strip: slate with "Nederlands ▾".
- Header: logo left; Home (orange underline when active), Over ons ▾, Onze diensten ▾, Onze expertises ▾, Nieuws, Vacatures, Contact ▾.
- Hero tracking box: "MyDYNALOGIC" title, Track & Trace Code and Postcode inputs, slate "Bekijk" button.
- Review strip: Trustpilot 4.3 stars on light grey.
- Banner: photo with orange bar headline and white uppercase text.

## 6. Imagery and icons

Staff photography in grey/orange uniforms; orange chevron shapes; Trustpilot stars; a scroll-to-top circle icon.

## 7. Theme mapping

- `accent` = slate blue `#66839c` (the site's button colour). White on it is about 3.9:1, so light mode darkens it slightly for white labels; dark mode uses a lighter slate `#7b97ae` with a dark label.
- Second colour: Dynalogic orange `#f0962e` for the glow and reached route.
- `bg`/panels white, `text` `#282828`, muted `#5f6266`.
- Dark variant: slate-black `#111518`, panels `#1c2227`.
- Radius 2px (the site is almost square); Open Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#282828` (14.7:1) | `#5f6266` (6.1:1) | `#5d7791` / `#ffffff` (4.7:1) | `#4f657b` (6.0:1) |
| dark | `#111518` | `#1c2227` | `#f3f5f6` (16.8:1) | `#a2a4a6` (6.4:1) | `#7b97ae` / `#0f1418` (6.1:1) | `#a7bac9` (8.0:1) |

Changed from the draft: light `bg` `#e4e9ed` → `#ffffff`; light `accent` `#1890d7` → `#5d7791`; light `text` `#111c22` → `#282828`; dark `bg` `#0d161c` → `#111518`; dark `accent` `#1890d7` → `#7b97ae`; `font` `"Roboto", Arial, sans-serif` → `"Open Sans", Roboto, "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `2px`.
Contrast adjustments: light accent #66839c -> #5d7791 so the #ffffff label reaches 4.5:1.

Still to judge by eye: orange is the more recognisable brand colour; a designer may swap orange in as the accent (it would need a dark label); the darkened slate.
