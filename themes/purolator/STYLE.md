# Purolator: style brief

Looked at https://www.purolator.com/en in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/purolator.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Solid, conservative Canadian courier site: a full-bleed photo of a white Purolator delivery truck on a leafy suburban street with a large white headline 'It's not a package. It's a promise.®'; a floating white header box (1110px) at the top with the red/blue Purolator logo, icon links (Chat, Locations, Track a Shipment, Register), a blue 'Login' button and 'FR', and a light nav row (Shipping, Tracking, Services, Resources & Support with chevrons, blue search icon). A white tracking card overlaps the photo's bottom edge, topped by a red-then-blue stripe in the logo colours: input with a blue 'Track' button and three blue pictogram links (Ship Now, Get an Estimate, Pay a Bill). Round blue chat bubble bottom right; a 'Proudly Canadian' maple-leaf stamp on the photo. No cookie banner.

## 2. Colour roles

- Interface blue `#001996`: Login and Track buttons (white labels), links, pictograms, search and chat icons, card headings (~425 characters of text).
- Logo colours: red `#ee3124` and blue `#1c3f94` (SVG fills); the tracking card's top stripe repeats red then blue.
- Yellow `#fbdd40` for secondary promo buttons ('Get report', 'Learn more') with grey `#495057` labels.
- Text: `#212529` body (Bootstrap), `#111111` utility links, white on the photo.
- Backgrounds: white header and cards, light grey `#f8f9fa` sections.

## 3. Typography

- Family: 'Open Sans' with Bootstrap's system fallbacks. Stack: `"Open Sans", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Hero h1 44px / 52.8px weight 500 (light, friendly); card h2 20px / 30px weight 400 in blue; nav 20px light; utility links 14px; body 16px / 24px.
- Sentence case.

## 4. Shape and spacing

- Bootstrap radii: buttons 4–4.8px, inputs 4px, cards 4px with a soft shadow; round chat button.
- Header box 114px, content 1110px (245–1355px); hero ~670px tall.
- Medium density.

## 5. Components

- Floating header box: logo, icon utility links, blue Login button, FR toggle; nav with dropdown chevrons.
- Hero photo with headline and subline.
- Tracking card: red/blue top stripe, label with icon, input + blue Track button, LTL link, three pictogram actions.
- Promo cards with yellow buttons further down; blue round chat bubble.

## 6. Imagery and icons

Documentary photography of Purolator vehicles in Canadian neighbourhoods; solid blue pictograms; the italic slashed wordmark.

## 7. Theme mapping

- `accent` = Purolator interface blue `#001996` with white labels (about 13:1), the colour of every button and link on the site.
- Second colour: logo red `#ee3124` for the glow and reached route.
- `bg`/panels white, `text` `#212529`, muted `#495057`.
- Dark variant: navy `#0a0f24` with `#151b38` panels; accent lightened to `#3550d6` so it reads on the dark page.
- Radius 4px; Open Sans stack.
- The draft used the logo red `#d71a35` as accent; on the site red is only in the logo and the card stripe.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#212529` (15.4:1) | `#495057` (8.2:1) | `#001996` / `#ffffff` (13.3:1) | `#001372` (15.7:1) | `#001372` (15.7:1) |
| dark | `#0a0f24` | `#151b38` | `#f8f9fa` (16.4:1) | `#a2a5ad` (7.0:1) | `#3550d6` / `#ffffff` (6.4:1) | `#667ee1` (4.6:1) | `#7083e2` (5.0:1) |

Changed from the draft: light `bg` `#fef8f9` → `#ffffff`; light `accent` `#d71a35` → `#001996`; light `text` `#221113` → `#212529`; dark `bg` `#1c0d0f` → `#0a0f24`; dark `accent` `#d71a35` → `#3550d6`; dark `text` `#f6f3f4` → `#f8f9fa`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; `radius` `2px` → `4px`.
Contrast adjustments: dark accent-hover #4e66db -> #667ee1 (4.5:1 as text on page and panel).

Still to judge by eye: red is the brand's best-known colour but only glow and route use it here; the dark accent is a lightened blue; the dark variant, which the site does not have.
