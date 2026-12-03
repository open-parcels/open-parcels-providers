# La Poste: style brief

Looked at https://www.laposte.fr/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/la_poste.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Cheerful, orderly French postal e-commerce site: a thin yellow line across the very top, a white header with the blue swift-bird "LA POSTE" logo, a big rounded search field, outlined utility buttons and small icon links, then a full-width yellow promo band and three illustrated colour cards (green, sky blue, yellow). A white floating panel with a large blue heading holds the tracking form and a yellow button. Yellow carries the warmth, blue carries the identity.

## 2. Colour roles

- Brand/primary: La Poste yellow `#ffcb00` (top rule, promo band ~11% of the screen, tracking button, yellow card).
- Secondary/identity: La Poste blue `#003da5` (logo, big "Suivre un courrier ou un colis" heading, primary action token `--color-action-primary-background-default`, hover `#003692`; label colour on the yellow button).
- Backgrounds: white; `#f7f7f7` for cards and the Professionnels strip; footer `#f6f6f6`.
- Text: body `#282828`; headings/nav `#3c3c3c`; muted `#636363`/`#717171`.
- Links: dark text underlined with an arrow; "Idées cadeaux" in magenta `#c12e88`; "Professionnels" pill in purple-magenta `#a71680`.
- Extra palette tokens: pink `#d01672`, purple `#7f3fff`, turquoise `#007a7a` (with pale backgrounds `#ffecf5`, `#f4eeff`, `#daf7f5`).
- Borders: header bottom 1px `#c6c6c6`; inputs/utility buttons 1px `#e1e1e1`; tracking input 1px dark grey.

## 3. Typography

- Families: solaris-roboto (Roboto variant) for body and UI; Montserrat for nav, promo and big headings; a proprietary `laposte` icon/brand font. Stack: `Roboto, Montserrat, "Segoe UI", Arial, sans-serif`.
- Tracking heading ~36px Montserrat bold blue; promo heading 20px weight 700; card titles 18px weight 700 UPPERCASE; nav 15px Montserrat weight 600; body 16px / 24px; tiny caps labels (AIDE, SE CONNECTER) ~9px.
- Cards titles in caps, everything else sentence case.

## 4. Shape and spacing

- 8px radius on search field, utility buttons, cards, tracking panel and buttons; pills for tags; white "J'en profite" button 4px.
- Header 99px plus a 56px nav row with a 1px grey divider; tracking panel with a soft shadow; content width ~1376px (cards from x=112); moderately dense.

## 5. Components

- Header: logo, wide search field, Accès rapides and Changer de site outlined buttons, icon links (Aide, Se connecter, Panier).
- Nav row: Le courrier, Le colis, Le transfert de courrier, Les services, Tous nos produits (each with chevrons), magenta Idées cadeaux, Laposte.net link right.
- Promo band: full-width yellow with illustration and white pill button.
- Cards: three 8px-rounded colour cards with flat festive illustrations and arrow links.
- Tracking panel: white, shadowed, blue heading, 8px input, yellow "Suivre votre envoi" button with dark-blue text.

## 6. Imagery and icons

Flat, colourful editorial illustrations (gifts, birds, parcels, bikes) with sparkle motifs; simple line icons; the blue bird logo.

## 7. Theme mapping

- `accent` = La Poste yellow `#ffcb00` with La Poste blue `#003da5` labels (~6:1), exactly as the tracking button.
- `bg`/panels white, `text` `#282828`, muted `#636363`.
- Second colour: blue `#003da5` for the glow and reached route.
- Dark variant: deep navy `#0c1526` with `#16223a` panels so the blue identity survives; yellow accent with a navy label.
- Radius 8px; Roboto/Montserrat stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#282828` (14.7:1) | `#636363` (6.0:1) | `#ffcb00` / `#003da5` (6.2:1) | `#b48f00` (3.1:1) |
| dark | `#0c1526` | `#16223a` | `#f7f6f3` (16.9:1) | `#a2a5a9` (6.4:1) | `#ffcb00` / `#0c1526` (12.0:1) | `#ffda47` (11.6:1) |

Changed from the draft: light `bg` `#f0f1f5` → `#ffffff`; light `accent` `#003da5` → `#ffcb00`; light `text` `#111722` → `#282828`; dark `bg` `#0d131c` → `#0c1526`; dark `accent` `#003da5` → `#ffcb00`; dark `text` `#f3f4f6` → `#f7f6f3`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, Montserrat, "Segoe UI", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether blue `#003da5` should be the accent instead (it is the site's primary action token, though the visible CTA is yellow); the dark variant, which the site does not have.
