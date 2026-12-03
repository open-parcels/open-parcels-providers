# UniUni: style brief

Looked at https://www.uniuni.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/uniuni.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, friendly North American last-mile courier: a pale blue-grey utility strip (Track Package, Customer Support, DSP, Small Business Log-in), a white header with the shield-and-cube 'uniuni' logo (black + orange) and bold dark nav (Services, Resources, About Us, Get A Quote, English); then a white split hero with a large bold orange headline 'Smarter Last-Mile Shipping for E-commerce', dark body text with an underlined orange 'Talk to Sales >' link, a 'Track your package' card (white, soft shadow, rounded) with a yellow-to-orange gradient 'Track' button and an orange helper line, beside a cut-out photo of a smiling woman holding a branded box inside a rounded-hexagon shape with orange dots. No cookie banner.

## 2. Colour roles

- UniUni orange `#ff8f1c` (headline, links, helper text), `#f79045` and the logo's `#f68841`; the Track button runs a gradient `#ffc000` → `#ff893d` with a white label.
- Near-black `#101820` (body text, nav), `#2a2a2a`, logo black `#212121`.
- Backgrounds: white, pale blue-grey `#eff4f7` utility strip and sections.
- A blue `#0048ff` appears in a small element further down.

## 3. Typography

- Family: 'Poppins'. Stack: `Poppins, "Segoe UI", Roboto, Arial, sans-serif`.
- Hero headline ~60px / 1.1 weight 600 in orange; 'Track your package' 18px weight 600; nav 16px weight 600; body 16px / 26.4px.
- Title case in the headline and nav.

## 4. Shape and spacing

- Rounded: tracking card and button 10px; the photo sits in a rounded hexagon; dots are circles.
- Utility strip 42px, header ~90px; content 1420px (70–1490px), hero column from x=190.
- Low density, airy.

## 5. Components

- Utility strip with service links; header with logo, nav dropdowns and language.
- Hero: orange headline, copy with underlined link, tracking card with gradient button and helper text.
- Decorative hexagon photo frame with orange dots.

## 6. Imagery and icons

Cut-out stock photography in a geometric frame; small orange circles; the shield-and-cube mark.

## 7. Theme mapping

- `accent` = UniUni orange `#ff8f1c` kept exact, with a near-black `#101820` label: white on it is only 2.4:1 and darkening it far enough would turn it brown.
- Second colour: near-black `#101820` for the glow and reached route.
- `bg`/panels white, `text` `#101820`, muted `#545b63`.
- Light `accent-hover` and `focus` become a dark orange-brown so links stay readable on white.
- Dark variant: blue-black `#0e1318` with `#1a2128` panels, the same orange with a dark label.
- Radius 10px; Poppins stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#101820` (17.9:1) | `#545b63` (6.9:1) | `#ff8f1c` / `#101820` (7.8:1) | `#b65900` (4.8:1) | `#e87300` (3.1:1) |
| dark | `#0e1318` | `#1a2128` | `#eff4f7` (15.1:1) | `#9ea3a7` (6.6:1) | `#ff8f1c` / `#101820` (7.8:1) | `#ff9e3b` (8.2:1) | `#ffb263` (9.4:1) |

Changed from the draft: light `bg` `#fffcf8` → `#ffffff`; light `text` `#221a11` → `#101820`; dark `bg` `#1c140d` → `#0e1318`; dark `text` `#f6f5f3` → `#eff4f7`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `Poppins, "Segoe UI", Roboto, Arial, sans-serif`; `radius` `8px` → `10px`.
Contrast adjustments: light accent-hover #ff8202 -> #b65900 (4.5:1 as text on page and panel).

Still to judge by eye: the site writes white on orange gradients (low contrast) where the theme uses dark labels; the dark reached route on the dark map; the dark variant, which the site does not have.
