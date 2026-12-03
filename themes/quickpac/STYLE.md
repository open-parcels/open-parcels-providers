# Quickpac: style brief

Looked at https://quickpac.ch/de in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/quickpac.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Small Swiss same-day courier, now part of Planzer. https://www.quickpac.ch/ redirects to /en, which on 2026-12-03 showed a 404 ('Wir konnten die gesuchte Seite leider nicht finden'), so the German home /de was used. A boxed 1470px layout: a wide photo hero (a green electric Quickpac van beside a cream Planzer truck under a blue sky) with the white Quickpac logo on a green slanted corner band top left, and a top-right block with a green bar (DE/EN, a pale-green search field, Login) over a grey nav strip (Home active in white, Sendung verfolgen, Jobs, uppercase). Under the photo, a pale-green tracking strip with 'Track consignment', a white input and a green 'SEARCH' button; then a big centred charcoal headline and light body copy. Green, grey and white; no cookie banner.

## 2. Colour roles

- Brand green `#34a02e`: the top bar, logo band, Search and 'Offerte anfordern' buttons (white uppercase labels), ~1% of the area but the identity colour; pale field green `#8fca8b`.
- Tints: pale green `#dff1d1` tracking strip (~8%), `#f0f7e9` lighter.
- Grey `#9f9f9f` nav strip and footer; dark teal `#18687d` for the separate 'Quickmail' link on the 404 page.
- Text: charcoal `#374151` headings, `#333333` body, white on green and grey; Tailwind grey `#6b7280` small text.

## 3. Typography

- Family: 'futura-pt' (Adobe Fonts), geometric. Stack: `futura-pt, Futura, "Century Gothic", "Segoe UI", sans-serif`.
- h1/h2 48px / 49px weight 600 centred; section h2 36px / 50.4px; body ~20px light (300) centred; nav and buttons 14px uppercase weight 400–500.
- Uppercase for nav and buttons, sentence case otherwise.

## 4. Shape and spacing

- Fully square: buttons, inputs, nav tabs and panels have 0 radius; only the logo band is slanted.
- Hero 400px; tracking strip 80px; boxed content 1470px with grey margins.
- Low density, big centred headlines.

## 5. Components

- Top-right header block: green utility bar (languages, search field, login) over a grey nav strip with a white active tab.
- Tracking strip: label, white input, green uppercase Search button with an icon.
- Centred intro text, news teasers, 'Wo ist mein Quickpac-Paket?' section.
- Grey footer with the Quickpac Planzer AG address in white.

## 6. Imagery and icons

Bright outdoor vehicle photography (green electric vans); the white logo on a green slant; fontello line icons.

## 7. Theme mapping

- `accent` = Quickpac green `#34a02e`; light variant darkened just enough for white labels (white on `#34a02e` is only 3.2:1).
- Second colour: dark teal `#18687d` for the glow and reached route.
- `bg`/panels white, `text` `#374151`, muted `#5b6472`.
- Dark variant: green-black `#0f170e` with `#1a2619` panels, the full green with a near-black label.
- Radius 0 (the site is square throughout); futura-pt stack.
- The draft accent was teal `#1f6f80`; the site's brand colour is green.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#374151` (10.3:1) | `#5b6472` (6.0:1) | `#2d8427` / `#ffffff` (4.7:1) | `#24681f` (6.8:1) | `#24681f` (6.8:1) |
| dark | `#0f170e` | `#1a2619` | `#f0f7e9` (14.9:1) | `#9fa69a` (6.5:1) | `#34a02e` / `#111111` (5.6:1) | `#3ec037` (6.8:1) | `#51cb4a` (7.7:1) |

Changed from the draft: light `bg` `#f8fbfb` → `#ffffff`; light `accent` `#1f6f80` → `#2d8427`; light `text` `#111f22` → `#374151`; dark `bg` `#0d191c` → `#0f170e`; dark `accent` `#1f6f80` → `#34a02e`; dark `text` `#f3f6f6` → `#f0f7e9`; `font` `"Helvetica Neue", Helvetica, Arial, sans-serif` → `futura-pt, Futura, "Century Gothic", "Segoe UI", sans-serif`.
Contrast adjustments: light accent #34a02e -> #2d8427 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darkened light-variant green; square corners everywhere; that /en was a 404 on the day; the dark variant, which the site does not have.
