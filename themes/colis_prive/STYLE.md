# Colis Privé: style brief

Looked at https://www.colisprive.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/colis_prive.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Playful, friendly French last-mile courier (the site redirects colisprive.com → colisprive.fr). A gradient announcement strip ("Colis Privé becomes paack", white → periwinkle `#4169e1`-ish), then a solid lavender `#ab79ff` header band with white nav, a bright lifestyle photo hero (smiling woman hugging a box) with black headline and a lavender second line, and a white tracking card floating over the photo. Below, deep aubergine `#450c69` blocks. Flat, square, cheerful.

## 2. Colour roles

- Brand/primary: lavender `#ab79ff`: header band (about 12% of the first screen), filled buttons ("Suivre", "En savoir plus"), accent line in the headline.
- Secondary: deep aubergine `#450c69` (footer and content blocks, logo pin), about 2% above the fold.
- Announcement strip: gradient from white to royal blue `#4169e1` (Paack colour).
- Backgrounds: white `#ffffff` (body, tracking card); light lavender `#efe5ff`-ish fill for the outlined "Besoin d'aide ?" button.
- Text: headings black `#000000`; body `#404040`; navy `#0e1330` in sections; white on lavender.
- Links: royal blue `#4169e1` in nav icons, lavender for emphasis.
- Borders: inputs 1px aubergine `#450c69`; outlined button 2px lavender.

## 3. Typography

- Family: Bricolage Grotesque (webfont, a quirky grotesque) for everything; Outfit loaded for the strip. Stack: `"Bricolage Grotesque", Outfit, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- h1 40px/48px weight 600; h2 30px/36px weight 600; h3 22px weight 600; nav 18px weight 600 white; sub-nav 14.4px; buttons 16px weight 500; body 16px/24px.
- Sentence case everywhere.

## 4. Shape and spacing

- Square: buttons, inputs and cards have 0 radius; only the cookie tab has 7px corners.
- Header 109px lavender band plus a 46px strip; no shadows except a soft one under the tracking card.
- Content width ~1180px (210–1390px at 1600px). Medium density, generous hero.

## 5. Components

- Header: logo pin with "À votre service!" tagline left, nav with chevrons (Particuliers, E-commerçants, Nous rejoindre, À propos, Aide), "Mon espace distributeur" link and a white language select right.
- Tracking card: white, square, title "Où est mon colis ?", two outlined inputs (parcel number, postcode), filled lavender "Suivre" and outlined lavender "Besoin d'aide ?" buttons.
- Content: image + aubergine text panels side by side.

## 6. Imagery and icons

Bright lifestyle photography with real customers; the map-pin logo (black/aubergine); the Paack red pin appears in the strip during the merger.

## 7. Theme mapping

- `accent` = lavender. White on `#ab79ff` is only about 2.9:1, so light mode keeps the site's white label and darkens the lavender for buttons (see table); dark mode keeps the true lavender with a near-black aubergine label.
- `bg`/panels white, `text` navy `#0e1330`, muted `#555866`.
- Second colour: aubergine `#450c69` for the glow and reached route.
- Dark variant: aubergine-black `#170a22`, panels `#241332`.
- Radius 0px from the square buttons, inputs and cards; Bricolage Grotesque stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0e1330` (18.2:1) | `#555866` (7.1:1) | `#904cff` / `#ffffff` (4.5:1) | `#7a28ff` (5.9:1) |
| dark | `#170a22` | `#241332` | `#f4f3f7` (17.2:1) | `#a49faa` (6.7:1) | `#ab79ff` / `#16081f` (6.3:1) | `#d8c0ff` (10.6:1) |

Changed from the draft: light `bg` `#fbf9fb` → `#ffffff`; light `accent` `#6a277f` → `#904cff`; light `text` `#1e1122` → `#0e1330`; dark `bg` `#180d1c` → `#170a22`; dark `accent` `#6a277f` → `#ab79ff`; dark `text` `#f6f3f6` → `#f4f3f7`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `"Bricolage Grotesque", Outfit, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `12px` → `0px`.
Contrast adjustments: light accent #ab79ff -> #904cff so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darker lavender of light-mode buttons versus the site's paler `#ab79ff`; whether aubergine would be the better light accent; the brand is being merged into Paack from 2027, so the look may change.
