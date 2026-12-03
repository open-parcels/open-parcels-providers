# ELTA Courier: style brief

Looked at https://www.elta-courier.gr/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/elta_courier.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Greek national courier (ELTA group). Old-school Bootstrap layout: a white header with the red ΕΛΤΑ Courier logo (Hermes-head swoosh) and a long grey-bordered shipment search field with a square burgundy search button; a full-width burgundy `#960e25` nav bar with white uppercase Greek links and flags; then a full-width photo carousel (yellow sorting robots in front of a red ELTA Courier wall) with a black headline and a square burgundy "ΠΕΡΙΣΣΟΤΕΡΑ" button. A Cookiebot banner covers the lower half of the screenshot.

## 2. Colour roles

- Brand/primary: ELTA burgundy `#960e25` (nav bar ~6% of the first screen, search and CTA buttons) and logo red `#b01020`.
- Backgrounds: white (~43%); photo hero.
- Text: body `#333333`; near-black `#141414`; black h3; nav `#f2f2f2`/white on burgundy; input text `#555555`.
- Borders: inputs 1px `#cccccc` with an inset shadow (Bootstrap 3).
- Cookiebot blues `#1032cf`/`#2a4eef` are the consent tool's, not the brand's.
- Imagery adds the Hellenic Post yellow of the sorting robots.

## 3. Typography

- Family: Roboto. Stack: `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h1 30px/40px weight 700; h2 30px/33px weight 700; h3 24px weight 700 UPPERCASE Greek; nav 14px weight 400 UPPERCASE; body 14px/20px.

## 4. Shape and spacing

- Square everywhere: buttons, inputs, nav bar (0 radius); carousel arrows are faint circles.
- Header 86px white + 50px nav bar; content ~1140px Bootstrap container. Dense, utilitarian.

## 5. Components

- Header: logo left, wide shipment search ("Αναζήτηση Αποστολής") with a joined burgundy square search button.
- Nav bar: ΣΧΕΤΙΚΑ ΜΕ ΕΜΑΣ, ΥΠΗΡΕΣΙΕΣ, ΕΠΙΧΕΙΡΗΣΕΙΣ, ΣΥΝΕΡΓΑΣΙΑ, ΕΡΓΑΛΕΙΑ, ΕΠΙΚΟΙΝΩΝΙΑ, flags.
- Hero carousel with left/right arrows and a square burgundy button.
- Service blocks below (ΔΙΕΘΝΕΙΣ ΑΠΟΣΤΟΛΕΣ, TRACKING ΑΠΟΣΤΟΛΩΝ).

## 6. Imagery and icons

Operations photography (sorting robots, branded walls); the Hermes-head logo; Font Awesome icons.

## 7. Theme mapping

- `accent` = burgundy `#960e25` with white labels (about 9:1).
- `bg`/panels white, `text` `#333333`, muted `#666666`.
- Second colour: charcoal `#333333` for the glow and reached route.
- Dark variant: warm near-black `#161112`, panels `#241b1d`, accent lifted to a brighter crimson `#c2273f` so it reads on dark.
- Radius 0px; Roboto stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#666666` (5.7:1) | `#960e25` / `#ffffff` (8.8:1) | `#750b1d` (11.5:1) |
| dark | `#161112` | `#241b1d` | `#f6f3f3` (16.9:1) | `#a5a2a2` (6.6:1) | `#c2273f` / `#ffffff` (5.7:1) | `#dd5469` (4.4:1) |

Changed from the draft: light `bg` `#fdf8f8` → `#ffffff`; light `accent` `#b01d23` → `#960e25`; light `text` `#221111` → `#333333`; dark `bg` `#1c0d0e` → `#161112`; dark `accent` `#b01d23` → `#c2273f`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the dark-mode crimson; the logo red `#b01020` vs the burgundy UI colour.
