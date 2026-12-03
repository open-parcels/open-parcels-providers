# Spee-Dee Delivery: style brief

Looked at https://speedeedelivery.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/speedee.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Straightforward US Midwest regional carrier: a black top bar with a coral-red 'REQUEST AN ESTIMATE' button and the phone number, a white header with the round black-and-white Spee-Dee courier badge, bold condensed uppercase nav (Why Spee-Dee?, Services, Track a Shipment, Find a Location, Customer Service, Contact Us, News), a Shipit logo and a search icon; then a boxed photo hero (a Spee-Dee truck on a bridge over a waterfall) with a heavy white headline 'Better Overnight Delivery. Lower Price.' and a coral 'SHIPPING SERVICES →' button; a translucent light-grey band with three coral-titled quick actions and red line icons (Track a Shipment, Shipping Calculator, Find a Location). No cookie banner.

## 2. Colour roles

- Coral red `#ff4734`: CTA buttons (white uppercase labels), quick-action titles and line icons (~50 characters of coloured text).
- Black `#000000`: top bar (5%), nav text, the logo badge, footer; charcoal `#303030` accents.
- Greys: `#666666` body and submenu text, `#f3f3f3` translucent action band, `#eeeeee` search field.
- White page and header.

## 3. Typography

- Family: 'PilcrowSoft' (rounded slab-ish grotesque), Inria Sans on the top-bar button. Stack: `PilcrowSoft, "Segoe UI", Arial, sans-serif`.
- Hero h1 65px / 65px weight 800 white; quick-action titles 24px weight 700 uppercase in coral; nav 14px weight 700 uppercase; body 16px / 24.8px.
- Uppercase for nav, buttons and section titles.

## 4. Shape and spacing

- Almost square: buttons 1–3px, search field square; the logo is a circle.
- Top bar 45px, header ~150px; boxed hero 1200px (200–1400px).
- Medium density, bold uppercase.

## 5. Components

- Black top bar with estimate button and phone.
- Header: badge logo, uppercase nav, Shipit partner logo, search.
- Hero: photo, heavy headline, coral button with arrow.
- Quick-action band: three icon + coral title + grey text blocks with arrows.
- Photo cards of staff below.

## 6. Imagery and icons

Documentary photos of trucks and staff in Midwest landscapes; thin coral line icons; the vintage-style round courier badge.

## 7. Theme mapping

- `accent` = Spee-Dee coral `#ff4734`; light variant darkened just enough for white labels (white on `#ff4734` is 3.3:1), as on the site's white-on-coral buttons.
- Second colour: charcoal `#303030` (the black bars, softened for the dark map) for the glow and reached route.
- `bg`/panels white, `text` black, muted `#666666`.
- Dark variant: neutral `#121212` with `#1f1f1f` panels, the full coral with a near-black label.
- Radius 3px; PilcrowSoft stack.
- The draft accent was a deeper red `#e2231a`; the site's buttons are the lighter coral.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#666666` (5.7:1) | `#e81300` / `#ffffff` (4.6:1) | `#c41000` (6.1:1) | `#c41000` (6.1:1) |
| dark | `#121212` | `#1f1f1f` | `#f3f3f3` (15.2:1) | `#a2a2a2` (6.6:1) | `#ff4734` / `#111111` (5.6:1) | `#ff6c5d` (6.1:1) | `#ff887b` (7.3:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#e2231a` → `#e81300`; light `text` `#221111` → `#000000`; dark `bg` `#1c0e0d` → `#121212`; dark `accent` `#e2231a` → `#ff4734`; dark `text` `#f6f3f3` → `#f3f3f3`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `PilcrowSoft, "Segoe UI", Arial, sans-serif`; `radius` `0px` → `3px`.
Contrast adjustments: light accent #ff4734 -> #e81300 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the darkened light coral; the black top bar has no token; the dark variant, which the site does not have.
