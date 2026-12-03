# Cargus: style brief

Looked at https://www.cargus.ro/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/cargus.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Warm, confident Romanian courier: a light-grey utility strip and white header with the orange-and-brown shield logo on the left, a full-bleed photo hero (a courier at a Cargus Ship & Go point at dusk) with a heavy white Montserrat headline, then white sections with orange accents. Orange is used sparingly against near-black text; the overall feel is bold and friendly rather than corporate.

## 2. Colour roles

- Brand/primary: Cargus orange `#f68121` (logo shield, track and cookie buttons, footer links, chat bubble); about 3% of the first screen.
- Secondary: near-black `#161717` (logo wordmark, headings, nav); brown `#7a3e12`-ish shade inside the shield.
- Backgrounds: white `#ffffff` (header, content), utility strip and icon buttons light grey `#f1f2f2`, warm tint `#fff6ee` for highlight boxes, grey `#e6e7e8` for dividers.
- Text: headings/body `#161717`; muted grey ~`#5c5f61`; white on the photo hero.
- Links: orange `#f68121`, underlined in body copy.
- Palette extras from the site's design tokens: purple `#a74cb5`, indigo `#5132aa`, lime `#b9d171`, light orange `#fcb251` (campaign/illustration use).
- Borders: inputs 1px light grey, 8px radius.

## 3. Typography

- Family: Montserrat (loaded webfont) for headings, nav and buttons; the cookie banner uses the system sans. Stack: `Montserrat, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h1 48px weight 800; section h2 44–48px weight 900 UPPERCASE, line-height ~49px; h3 20px weight 700; nav 12–13px weight 500–600; buttons 18px weight 700; body 16px.
- Headings very heavy; nav and buttons in sentence case; section titles in caps.

## 4. Shape and spacing

- Buttons and inputs 8px radius; cookie buttons are full pills (50px); icon buttons (search, MENIU) square-ish light-grey tiles with ~8px corners.
- Header ~147px (36px utility strip + ~110px logo row), no shadow or border; content width ~1250px centred with ~175px side margins at 1600px.
- Medium density, generous hero.

## 5. Components

- Header: utility strip (app install, Proiect Fuziune, Urmărește, Trimite, MyCargus Login, Contact, language) with small line icons; main row with logo left, search tile and a "MENIU" hamburger tile right.
- Hero: full-width photo with dark overlay, white headline and sub-line.
- Tracking: "URMĂREȘTE UN COLET" section with an 8px-rounded input and a filled orange "Urmărește" button (white label on the site).
- Floating orange round chat button bottom right ("Chat cu Carly").
- Footer: dark with orange links.

## 6. Imagery and icons

Warm, realistic lifestyle photography of couriers and parcel points; thin dark line icons in the utility nav; the shield logo also appears as a pinned badge on the cookie banner.

## 7. Theme mapping

- `accent` = Cargus orange `#f68121`. White on it is only 2.9:1, so the theme labels it with near-black `#161717` (light) / `#111111` (dark) instead of darkening the orange.
- `bg`/panels white, `text` `#161717`, muted `#5c5f61`.
- Second colour: near-black `#161717` for the glow and reached route.
- Dark variant: neutral near-black `#141414` with `#202020` panels so the orange stays the only colour.
- Radius 8px from buttons and inputs; font Montserrat stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#161717` (18.0:1) | `#5c5f61` (6.4:1) | `#f68121` / `#161717` (6.9:1) | `#ea6f0a` (3.1:1) |
| dark | `#141414` | `#202020` | `#f6f5f3` (16.9:1) | `#a5a4a3` (6.5:1) | `#f68121` / `#111111` (7.3:1) | `#f9a866` (8.4:1) |

Changed from the draft: light `bg` `#fffbf8` → `#ffffff`; light `text` `#221911` → `#161717`; dark `bg` `#1c140d` → `#141414`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `Montserrat, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `8px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the dark label on orange buttons (the site uses white); whether the light glow should use the warm `#fff6ee` tint; the dark variant, which the site does not have.
