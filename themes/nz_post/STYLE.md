# NZ Post: style brief

Looked at https://www.nzpost.co.nz/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/nz_post.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Tidy, trustworthy New Zealand post: a dark navy top bar with the round red NZ Post symbol and white bold nav, a deep-navy hero with a big white headline, a white pill "Shop now" button and a cut-out photo of a liveried van, then a white section with a bordered tracking field plus a royal-blue Track button and four red line-icon shortcuts, and photo cards below. Navy and royal blue carry the UI; red is reserved for the symbol and icons.

## 2. Colour roles

- Brand/primary: navy `#041e42` (`--mdc-theme-primary`; top bar and hero, ~11%+ of the first screen; headings on white).
- Action: royal blue `#0033a0` (`--mdc-theme-secondary`; Track button, outlined buttons, button labels on white); links bright blue `#0056f4` ("Track multiple ›").
- Brand red ~`#e4002b` (logo symbol, line icons, van livery); error `#f9423a`.
- Backgrounds: white; navy hero.
- Text: body `rgba(28,32,35,0.87)` ≈ `#1c2023`; secondary `rgba(28,32,35,0.62)` ≈ `#555a5e`; headings navy `#041e42`; white on navy.
- Borders: tracking field 1px grey; outlined buttons 1px `#0033a0`.

## 3. Typography

- Family: NZPSans (proprietary, a sturdy humanist sans) for everything. Stack: `"NZPSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h1 40px weight 700, line-height 48px; section h2 32px weight 500 (shown heavier in navy); card h3 24px weight 500; nav 16px weight 600; buttons 16px weight 500; body 16px/24px.
- Sentence case.

## 4. Shape and spacing

- 10px radius on pill-like buttons (Shop now, outlined actions); Track button 4px; tracking field square-ish with a 1px border; photo cards square.
- Top bar 60px navy, no border; content width ~1150px (x 224–1376); airy.

## 5. Components

- Top bar: red round symbol, Personal/Business/Shop/Tools/Contact & support, right side Search, Cart, Sign in, Register with icons, all white.
- Hero: navy with headline, white button, van image with motion blur.
- Tracking: "Track a parcel" label, "Track multiple ›" link, input + royal-blue Track button.
- Shortcuts: four red line icons with dark labels (Send a parcel, Find an address or postcode, Find a price, Find NZ Post).
- Cards: three photo cards under "Expecting a delivery?".

## 6. Imagery and icons

Natural, local lifestyle photography (porches, parcels, cats); red line icons; red/white van livery with the circular symbol.

## 7. Theme mapping

- `accent` = royal blue `#0033a0` with white labels (~11:1), as on the Track button; dark mode uses a lighter `#2a64e0`.
- `bg`/panels white, `text` `#1c2023`, muted `#555a5e`.
- Second colour: NZ Post red `#e4002b` for the glow and reached route.
- Dark variant: navy-black `#020f22` with `#0b1c36` panels, after the navy bar and hero.
- Radius 10px; NZPSans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1c2023` (16.4:1) | `#555a5e` (7.0:1) | `#0033a0` / `#ffffff` (10.6:1) | `#00287c` (13.2:1) |
| dark | `#020f22` | `#0b1c36` | `#f3f4f6` (17.4:1) | `#9ca2aa` (6.6:1) | `#2a64e0` / `#ffffff` (5.3:1) | `#6891e9` (5.5:1) |

Changed from the draft: light `bg` `#f8f9fb` → `#ffffff`; light `accent` `#1d3e8a` → `#0033a0`; light `text` `#111622` → `#1c2023`; dark `bg` `#0d121c` → `#020f22`; dark `accent` `#1d3e8a` → `#2a64e0`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"NZPSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `10px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: navy `#041e42` vs royal blue `#0033a0` as the accent; red could be the accent instead, but the site uses it only for the symbol and icons; the dark variant, which the site does not have as such.
