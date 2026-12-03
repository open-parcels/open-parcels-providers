# Mondial Relay: style brief

Looked at https://www.mondialrelay.fr/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/mondial_relay.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Warm, single-colour French parcel-relay brand: everything is Mondial Relay burgundy/raspberry `#96154a` on white. The header has the square "r" app-icon logo with the rounded Montserrat Alternates wordmark "Mondial Relay by InPost", raspberry nav links and an outlined "Solutions Pro" button, then a full-width raspberry utility bar (connexion, cart, country). Below sits a rounded hero card with photo and a raspberry promo panel with a white pill button, and a big raspberry headline. A large cookie dialog dims the page in the screenshot.

## 2. Colour roles

- Brand/primary: Mondial Relay raspberry `#96154a` (logo square, nav text, utility bar ~13% of the screen, headlines, filled buttons, footer background); used for nearly all colour.
- Secondary: InPost yellow (small yellow square in the logo icon; ~`#ffcd00`).
- Backgrounds: white; light grey `#eeeeee` for secondary buttons.
- Text: body black `#000000` / `#1d1d1f`; links `#3d3d3f` underlined; muted grey ~`#5c5c60`; headings raspberry.
- Footer: raspberry background with white text.
- Borders: 2px raspberry outline on "Solutions Pro".

## 3. Typography

- Families: Montserrat (body, headlines) and Montserrat Alternates (nav, wordmark-like labels). Stack: `Montserrat, "Montserrat Alternates", "Segoe UI", Arial, sans-serif`.
- h1 40px weight 700 raspberry; h2 35px weight 700; h3 20px Alternates weight 600; nav 15px weight 600; buttons 15px weight 700 (promo pill 25px); body 15px.
- Sentence case; promo text in caps.

## 4. Shape and spacing

- Outlined buttons 10px radius; promo button full pill (50px); hero and promo cards ~16px rounded; cookie buttons square.
- Header 171px (logo row ~108px + 63px raspberry bar), no shadow; content nearly full width (24px gutters); medium density.

## 5. Components

- Header: logo, nav (Suivi de colis, Envoi de colis, Points Relais® et Lockers, Aide) in raspberry Alternates, outlined Solutions Pro button.
- Utility bar: raspberry, with connexion, cart (Mon panier), globe + country.
- Hero: rounded photo card + raspberry promo card ("1 colis = 1 chance…") with a white pill "J'y vais ›".
- Service tiles: three raspberry square icon cards under the headline.
- Footer: raspberry with white text; round raspberry chat button.

## 6. Imagery and icons

Seasonal travel photography; thick white line icons on raspberry tiles; rounded app-icon logo.

## 7. Theme mapping

- `accent` = raspberry `#96154a` with white labels (~8.6:1), as on the site's filled buttons; dark mode lifts it to `#c02a68`.
- `bg`/panels white, `text` near-black `#1d1d1f`, muted `#5c5c60`.
- Second colour: InPost yellow `#ffcd00` (logo detail) for the glow and reached route.
- Dark variant: wine-black `#1a0a11` with `#2a121d` panels.
- Radius 10px; Montserrat stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1d1d1f` (16.8:1) | `#5c5c60` (6.7:1) | `#96154a` / `#ffffff` (8.4:1) | `#77113b` (10.9:1) |
| dark | `#1a0a11` | `#2a121d` | `#f6f3f5` (17.4:1) | `#a79fa3` (6.8:1) | `#c02a68` / `#ffffff` (5.6:1) | `#da578d` (4.8:1) |

Changed from the draft: light `bg` `#fcf8fa` → `#ffffff`; light `text` `#221118` → `#1d1d1f`; dark `bg` `#1c0d13` → `#1a0a11`; dark `accent` `#96154a` → `#c02a68`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Montserrat, "Montserrat Alternates", "Segoe UI", Arial, sans-serif`; `radius` `8px` → `10px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the cookie dialog dimmed most of the page; whether a pink tint (the dimmed hero shows raspberry at low alpha) suits accent-soft; the dark variant, which the site does not have.
