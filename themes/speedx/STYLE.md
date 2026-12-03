# SpeedX: style brief

Looked at https://www.speedx.io/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/speedx.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bold, tech-forward US last-mile carrier: a slim white header with the black "Speed" + bright blue "X" wordmark, then a full-bleed deep-navy-to-electric-blue hero with diagonal line graphics and an X-shaped photo cut-out of a white SpeedX van. Huge ultra-condensed uppercase headlines in white, bright sky-blue square-ish buttons. Energetic, high-contrast, very blue.

## 2. Colour roles

- Brand/primary: electric sky blue `#1aa3ff` (the X of the logo, Track My Package / Book A Discovery Call / Accept buttons, hero highlights); ~2% of the first screen as solid fills, much more inside the hero gradient.
- Secondary: navy `#000080` (section headings like "WHY LEADING BRANDS TRUST…") and the deep navy-blue hero gradient (~`#0a1f6b` → `#1a6fd8`).
- Backgrounds: white `#ffffff` (header, content sections), very light blue `#f4faff` (cookie panel, light text on hero).
- Text: body/nav `#0d111c` (near-black navy); headings on hero `#f4faff`/white; muted grey `#898888` (cookie settings link).
- Links: dark text with underline; no distinct link colour seen above the fold.
- Borders: none visible; buttons have no border.

## 3. Typography

- Families: Inter for body, nav and buttons; "Sofia Sans Extra Condensed" for display headings. Stack: `Inter, "Segoe UI", "Helvetica Neue", Arial, sans-serif` (the condensed display face has no common system equivalent).
- Hero h1 90px weight 900 UPPERCASE, line-height 81px (0.9); section h2 50px weight 900 UPPERCASE, line-height 45px; nav 20px weight 600 Capitalized; buttons 20px weight 600; body 20px / 32.5px (1.6).
- Large type overall; headings tightly leaded, body generous.

## 4. Shape and spacing

- Buttons 4px radius, solid fill, no border, ~58px tall with generous horizontal padding; cookie button square (0px).
- Header ~86px, white, no shadow or border; content inset ~100px each side at 1600px (≈1400px wide).
- Diagonal / X-shaped geometry in imagery; otherwise flat with no shadows except the cookie panel.

## 5. Components

- Header: logo left, nav (Ship With Us ▾, Drive With Us, About Us, Careers) in 20px semibold, "Support" text link and a filled blue "Track My Package" button on the right.
- Hero: navy-to-blue gradient with thin white line art and a van photo masked into an X shape; white condensed headline, white sub-text, blue "Book A Discovery Call" button.
- Cookie banner: light `#f4faff` card bottom-left with a grey underlined "Cookie settings" link and a small square blue "Accept" button.

## 6. Imagery and icons

Motion-blurred photography of white SpeedX vans masked into X/chevron shapes, overlaid on navy-blue gradients with thin white diagonal line work and small circle nodes; the X motif is the brand graphic. Icons minimal (chevron in the nav).

## 7. Theme mapping

- `accent` = SpeedX blue `#1aa3ff`. White on it is only ~2.8:1, so the theme labels it with near-black `#0d111c` instead of darkening the bright blue.
- `bg`/panels white, `text` `#0d111c`, muted `#5b6170` (the site's `#898888` is too light for 4.5:1).
- Second colour: navy `#000080` for the glow and reached route.
- Dark variant: deep navy `#070b1f` with `#111a3a` panels, echoing the hero gradient.
- Radius 4px from the buttons; Inter font stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0d111c` (18.8:1) | `#5b6170` (6.2:1) | `#1aa3ff` / `#0d111c` (6.9:1) | `#0096fa` (3.1:1) |
| dark | `#070b1f` | `#111a3a` | `#f3f5f6` (17.8:1) | `#9ea1a9` (6.6:1) | `#1aa3ff` / `#0d111c` (6.9:1) | `#61c0ff` (8.5:1) |

Changed from the draft: light `bg` `#f8fbfd` → `#ffffff`; light `accent` `#1688d5` → `#1aa3ff`; light `text` `#111b22` → `#0d111c`; dark `bg` `#0d161c` → `#070b1f`; dark `accent` `#1582cc` → `#1aa3ff`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Inter, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `8px` → `4px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the dark label on blue buttons (the site uses white); whether navy `#000080` should become the light accent with white labels instead; the dark variant's navy depth against the hero.
