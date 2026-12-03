# Dragonfly: style brief

Looked at https://www.dragonflyshipping.com.au/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/dragonfly.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Australian parcel network (Australia Post group), contemporary Swiss-style: a white header with a teal dragonfly mark and wordmark plus a "40" anniversary badge, small grey uppercase nav, divided icon cells on the right; a giant 128px bold grotesque headline "Delivery done different" stacked on the left, a tracking field below, and a colourful geometric illustration (teal, sand, mauve, blue and lime diagonal stripes) on the right half. A location-choice modal and a cookie card are open in the screenshot (page dimmed).

## 2. Colour roles

- Brand/primary: Dragonfly teal `#00a68f` (logo, H1 colour, filled pill buttons, "CHOOSE YOUR LOCATION" label, close icon); tokens also define `#01a7a7` (mid), `#008e8e` (dark) and pale teal `#e6f9f9` (light, ~36% of measured background area).
- Secondary: near-black `#1d2125` (headings, footer background, feedback toast).
- Backgrounds: white header/body; blue-white `#f5f8fa` panels and inputs; `#f0f4f7`, `#ededed` greys.
- Text: headings `#1d2125`; body slate `#2d4156`; muted slate `#566877` (nav, placeholders); borders `#c9d7df`.
- Illustration palette: sand, mauve, blue, lime and teal stripes.

## 3. Typography

- Family: Neue Montreal (webfont) for display, nav and buttons; Inter for inputs and small text. Stack: `"Neue Montreal", NeueMontreal, Inter, "Helvetica Neue", Arial, sans-serif`.
- H1 128px/147px weight 700 (giant, tight tracking); h2 44px/50.6px weight 700; nav 13px weight 500 UPPERCASE with letter spacing; body 18px/27px; buttons ~13–16px weight 600.
- Big contrast between huge headings and small uppercase nav.

## 4. Shape and spacing

- Pill buttons (fully rounded, 20px+); inputs 8px radius (left corners when joined to a button); cards and modals ~12–16px; feedback toast 8px.
- Header 72px with a 1px slate `#778f99` bottom border and vertical dividers between the icon cells. Left-aligned content at 40px gutter; very airy.

## 5. Components

- Header: logo, nav (TRACK, SEND ▾, DELIVER, WORK, TECH, ABOUT ▾, FAQ), CHANGE LOCATION ▾, search and notification icon cells.
- Hero tracking: "Track your parcel" label, large `#f5f8fa` input with `#c9d7df` 2px border, "Need help? ›" link.
- Location modal: illustration card, heading, select, teal pill "Continue".
- Cookie card: rounded white card, outlined pills (Customize, Decline All) and a teal pill (Accept All).

## 6. Imagery and icons

Flat geometric stripe illustrations and friendly flat spot illustrations (pin, documents) in teal and navy; thin line icons.

## 7. Theme mapping

- `accent` = Dragonfly teal. White on `#00a68f` is about 3.1:1, so light mode keeps the site's white label and darkens the teal for buttons; dark mode keeps the true teal with a near-black label.
- `bg` white, panels `#f5f8fa`, `text` `#1d2125`, muted `#566877`.
- Second colour: `#1d2125` for the glow and reached route.
- Dark variant: `#111417` with `#1d2125` panels (the site's footer colour).
- Radius 8px from inputs/cards (buttons on the site are pills).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#f5f8fa` | `#1d2125` (16.2:1) | `#566877` (5.4:1) | `#008373` / `#ffffff` (4.7:1) | `#005f54` (7.1:1) |
| dark | `#111417` | `#1d2125` | `#f3f6f6` (17.0:1) | `#a2a5a6` (6.5:1) | `#00a68f` / `#0b1412` (6.1:1) | `#00edcd` (10.8:1) |

Changed from the draft: light `bg` `#f8fcfb` → `#ffffff`; light `accent` `#0e9f8a` → `#008373`; light `text` `#112220` → `#1d2125`; dark `bg` `#0d1c19` → `#111417`; dark `accent` `#0e9f8a` → `#00a68f`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `"Neue Montreal", NeueMontreal, Inter, "Helvetica Neue", Arial, sans-serif`; `radius` `16px` → `8px`.
Contrast adjustments: light accent #00a68f -> #008373 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darker teal of light-mode buttons vs the site's `#00a68f`; pills vs 8px corners; whether the pale teal `#e6f9f9` should tint the page.
