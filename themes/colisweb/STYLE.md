# Colisweb: style brief

Looked at https://www.colisweb.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/colisweb.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Fresh, upbeat French B2B last-mile company (Groupe ID Logistics). A solid bright cyan header with the white swoosh-C logo, dark nav and a cream pill "Suivre ma livraison" button; below, a white hero with a chunky rounded display headline in black, a coral-red pill CTA, and a 2×2 grid of rounded photos (warehouse, cyan-wrapped van, courier in cyan vest). Then a cream `#f9f7f2` band with a big rounded top-left corner holding client logos. Clean, modern, slightly playful.

## 2. Colour roles

- Brand/primary: cyan `#15cbe3`: header band (~15% of the first screen), cookie accept pill, van livery and vests.
- Secondary/CTA: coral red `#ff1e44` ("Demander un devis" pill), about 1%.
- Backgrounds: white `#ffffff` hero; cream `#f9f7f2` for the client band, footer, cookie bar and the light pill buttons (~45% of measured background area).
- Text: navy-black `#131626` for nav and buttons; headings and body pure black `#000000`; cream `#f9f7f2` on cyan for the accept button label.
- Logo artwork uses cyan `#15CBE3` (blue variant) or white.
- Borders: Tailwind default `#e5e7eb`, rarely visible.

## 3. Typography

- Body/nav/buttons: Public Sans (webfont); display headings: Paytone One (rounded heavy display face). Stack: `"Public Sans", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`.
- Hero heading ~38px Paytone One, black, line-height ~1.05; body 20px regular; nav 16px weight 400–500; buttons 16px weight 500–700.
- Sentence case throughout.

## 4. Shape and spacing

- Buttons are full pills (9999px); photo tiles ~16px rounded corners; the cream band has a very large (~120px) top-left radius.
- Header 96px, flat cyan, no shadow; content ~1210px (195–1405px at 1600px). Airy.

## 5. Components

- Header: white logo left; nav (Solutions de livraisons, Nos transporteurs, Type de colis, RSE, À propos) in dark text; cream pill "Suivre ma livraison"; Groupe ID Logistics logo far right.
- Hero: headline, paragraph, red pill CTA; right side 2×2 photo grid.
- Client logo strip on cream. Cookie bar on cream with a cyan pill "Accepter" and text "Refuser".
- No tracking widget on the homepage (tracking is a separate page via the pill).

## 6. Imagery and icons

Real operations photography (warehouse, branded cyan van and vests, signing on a phone); small black line pictos in menus; swoosh-C logo mark.

## 7. Theme mapping

- `accent` = cyan `#15cbe3`. White on it is only about 1.9:1, so labels are the site's navy-black `#131626` (the site's header already puts dark text on cyan).
- `bg`/panels white, `text` `#131626`, muted `#555a6b`.
- Second colour: coral red `#ff1e44` for the glow and reached route.
- Dark variant: blue-black `#0d1018`, panels `#181c28`, same cyan.
- Radius 16px from the photo tiles (buttons on the site are pills).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#131626` (17.9:1) | `#555a6b` (6.9:1) | `#15cbe3` / `#131626` (9.1:1) | `#13a2b3` (3.1:1) |
| dark | `#0d1018` | `#181c28` | `#f3f6f6` (17.5:1) | `#a0a3a6` (6.7:1) | `#15cbe3` / `#0d1018` (9.7:1) | `#51dcef` (10.4:1) |

Changed from the draft: light `bg` `#f8fdfe` → `#ffffff`; light `text` `#112022` → `#131626`; dark `bg` `#0d1a1c` → `#0d1018`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `"Public Sans", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`; `radius` `20px` → `16px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the cream `#f9f7f2` should be the page background instead of white; red vs cyan for primary buttons (the site's CTA is red); the dark variant, which the site does not have.
