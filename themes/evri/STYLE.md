# Evri: style brief

Looked at https://www.evri.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/evri.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

UK parcel carrier Evri (formerly Hermes UK): bright and friendly. A navy `#00014d` utility strip, a mid-blue `#007bc4` header and hero band (~72% of the first screen) with the white EVRi wordmark, white nav (Send, Track, Return bold; Business, Locations, Careers, Help light), and a big white headline; a white rounded booking card with Send/Track/Return tabs, a teal promo pill, the price headline and four rounded form fields with a grey pill "Send a parcel" button. Below, a light grey `#eef2f4` page with four white rounded feature cards and circled-arrow icons. A cookie dialog is open in the screenshot (page dimmed).

## 2. Colour roles

- Brand/primary: Evri blue `#007bc4` (header/hero band), links/darker blue `#006baa`/`#0075ba`.
- Secondary: Evri navy `#00014d` (utility strip, all headings and body copy on white, Accept all pill).
- Highlight: aqua `#53efef` (label on navy buttons, promo accents); pale blue tab `#e5f2f9`; nav light blue `#cce5f3`.
- Backgrounds: light grey `#eef2f4` page (~25%), white cards (~55%), deep blue `#000c8c` accents.
- Text: navy `#00014d`; secondary slate `#4b5563`; muted `#676e7c`; disabled button grey `#c8ccd3`.
- Borders: inputs 1px grey with 8px corners; outlined pill 2px blue.

## 3. Typography

- Family: Poppins. Stack: `Poppins, "Segoe UI", Arial, Helvetica, sans-serif`.
- Hero H1 40px/50px weight 600 white; H3 28px/38px weight 600 navy; nav 16px (primary weight 600, secondary 400); utility 14px; form labels 14px; body 16px; buttons 16px weight 600.
- Sentence case throughout.

## 4. Shape and spacing

- Cards 16px radius; inputs 8px; buttons full pills (100px); tabs with 4px top corners; promo badges 4px.
- Utility strip 32px + header 64px + carousel strip 40px; content width 1200px (200–1400px). Comfortable density.

## 5. Components

- Utility strip: Home, News & Corporate; Log in | Sign up.
- Header: wordmark, Send / Track / Return, Business, Locations, Careers, Help, basket icon.
- Booking card: tabs (Send active white, Track pale blue), teal promo tag, "SEND from £2.62" headline, destination select, From/To postcode, Weight select, grey pill CTA with chevron, underlined help links.
- Feature cards: white, 16px corners, navy title, slate text, circled chevron.
- Cookie dialog: outlined blue and filled navy pills.

## 6. Imagery and icons

Photography of ParcelShop locations and couriers; circled chevron icons; playful SEND lettering.

## 7. Theme mapping

- Light `accent` = Evri blue `#007bc4` with white labels (about 4.6:1).
- Dark `accent` = aqua `#53efef` with navy `#00014d` labels, as on the site's navy pills.
- Second colour: navy `#00014d` for the glow and reached route.
- `bg` light grey `#eef2f4` with white panels, `text` navy `#00014d`, muted `#4b5563`.
- Dark variant: navy-black `#05072b` with `#0e1240` panels.
- Radius 16px from the cards (buttons are pills); Poppins stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#eef2f4` | `#ffffff` | `#00014d` (16.8:1) | `#4b5563` (6.7:1) | `#007bc4` / `#ffffff` (4.5:1) | `#0065a0` (5.5:1) |
| dark | `#05072b` | `#0e1240` | `#f3f5f6` (17.9:1) | `#9d9fad` (6.8:1) | `#53efef` / `#00014d` (13.5:1) | `#94f5f5` (14.1:1) |

Changed from the draft: light `bg` `#ebf2f8` → `#eef2f4`; light `accent` `#006baa` → `#007bc4`; light `text` `#111c22` → `#00014d`; dark `bg` `#0d161c` → `#05072b`; dark `accent` `#006baa` → `#53efef`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Poppins, "Segoe UI", Arial, Helvetica, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the dark variant's aqua accent; whether a blue header band should be suggested; the site's primary CTA is navy or grey, not blue.
