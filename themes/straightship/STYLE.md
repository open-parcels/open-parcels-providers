# StraightShip: style brief

Looked at https://www.straightship.com/new/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/straightship.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Plain cross-border fulfilment site (Asia to North America; redirects to /new/): a light grey header with the green-arc 'STRAIGHT SHIP' logo and a row of green line icons with contact details (phones for CA and NL, email, Burnaby BC address, business hours) and a 中文 / English switch; a charcoal nav bar `#464747` with uppercase white links (Home active in green) and a Login icon; a wide misty forest-road photo with a large thin white headline 'E-commerce Fulfillment Platform'; then 'Company Info' with a white rounded 'Track Your Shipment' card (serif title, grey copy, rounded grey input) beside grey body text. Calm green and grey. No cookie banner.

## 2. Colour roles

- Straightship green `#73b36e` (logo `#6aae66`/`#73b36e`, contact icons, active nav item, the rounded 'Track Result' button with white text).
- Charcoal `#464747`: nav bar (~7% of the screen) and footer; `#333333` in the logo.
- Backgrounds: page `#f5f5f7`, white cards, input `#f0f0f2`.
- Text: black headings and contact labels, body grey `#666666`, light grey `#999999`.

## 3. Typography

- Family: the system UI stack (no webfont loads; some headings fall to Helvetica Neue, the tracking title to a serif, the header contact text to PingFang SC). Stack used: `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`.
- Hero headline ~56px light white; section h3 40px / 44px weight 500; body 16px / 30px grey; nav 14px uppercase; contact text 12–14px.
- Uppercase nav, sentence case elsewhere.

## 4. Shape and spacing

- Cards 12px radius with a faint green-white gradient; tracking input and button 24px pills; nav square.
- Header 90px + nav 66px; content 1220px (190–1410px).
- Low density.

## 5. Components

- Contact header: icon + label + value blocks separated by thin rules; language switch.
- Charcoal nav bar with uppercase links and a padlock Login.
- Hero photo with headline.
- Tracking card: title, helper text, pill input, green pill button.

## 6. Imagery and icons

Moody aerial landscape photography; flat green line icons; the green arc logo.

## 7. Theme mapping

- `accent` = Straightship green `#73b36e` kept exact, with a near-black `#1a1a1a` label: white on it is only 2.6:1 and darkening it far enough would lose the soft green.
- Second colour: nav charcoal `#464747` for the glow and reached route.
- `bg` `#f5f5f7`, panels white, `text` black, muted `#5c5c5c` (the site's `#666666` is just short of 4.5:1 on its grey page).
- Dark variant: charcoal-black `#151616` with `#212222` panels, the same green with a dark label.
- Radius 12px; system UI stack.
- The draft green `#2f9e44` was more saturated than the site's.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f5f5f7` | `#ffffff` | `#000000` (19.3:1) | `#5c5c5c` (6.1:1) | `#73b36e` / `#1a1a1a` (7.0:1) | `#417c3b` (4.6:1) | `#559a4f` (3.2:1) |
| dark | `#151616` | `#212222` | `#f5f5f7` (15.0:1) | `#a4a5a6` (6.6:1) | `#73b36e` / `#111111` (7.6:1) | `#8dc189` (7.9:1) | `#a0cc9d` (9.0:1) |

Changed from the draft: light `bg` `#ecefed` → `#f5f5f7`; light `accent` `#2f9e44` → `#73b36e`; light `text` `#112214` → `#000000`; dark `bg` `#0d1c10` → `#151616`; dark `accent` `#2f9e44` → `#73b36e`; dark `text` `#f3f6f4` → `#f5f5f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`; `radius` `8px` → `12px`.
Contrast adjustments: light accent-hover #63aa5d -> #417c3b (4.5:1 as text on page and panel); light focus #579d51 -> #559a4f.

Still to judge by eye: dark labels on green where the site uses white; links and focus in the light variant become a dark green; the dark variant, which the site does not have.
