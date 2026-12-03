# CDL Last Mile: style brief

Looked at https://www.cdldelivers.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/cdl.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Plain, friendly regional US last-mile courier (northeast): a solid mid-blue header with a white CDL box-rocket logo, white nav links and two small pill buttons on top, then a full-bleed photo/video slider of a courier handing a parcel to a smiling customer with large thin white headlines. Simple, slightly dated small-business site; blue dominates, red is a small call-to-action spark.

## 2. Colour roles

- Brand/primary: CDL blue `#3d74b2` (whole 138px header, about 16% of the first screen).
- Secondary: bright red `#fb3e3e` (Client Log In button, rocket trail and "Last Mile Solutions" in the logo), about 1%.
- Tertiary: darker blue `#255d9c` (Track a Package button).
- Light blue `#a2d0ff` for the support e-mail link in the header.
- Backgrounds: photo slider below the header, white `#ffffff` content sections; footer charcoal `#282828`.
- Text: white on blue and on the photo; body copy in sections dark near-black.
- No visible borders in the first screen.

## 3. Typography

- Family: Open Sans (webfont), stack `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Slider headlines 50px weight 400, line-height 60px (thin and large); nav 16px weight 400 Title Case; header buttons 15px weight 400; e-mail link 19px weight 600.
- Sentence/Title case throughout, no all-caps except the slider dots' labels.

## 4. Shape and spacing

- Header buttons 5px radius, flat (no shadow, no border); slider nav dots are pills (58px radius) with 2px white outline.
- Header 138px, flat, no shadow or bottom border; content ~1160px between x≈220 and x≈1380 at 1600px.
- Airy, low density.

## 5. Components

- Header: logo left (212×100), utility row right (dark-blue "Track a Package", red "Client Log In", light-blue support e-mail), main nav row (Home, About Us, Services, Service Area, Careers, Drivers, Contact, search icon) in white.
- Hero: full-width photo/video slider with large thin white headlines ("Small Packages. Big Impact", "Proud to be a regional carrier", "We go the extra mile").
- Footer: charcoal `#282828`.
- No on-page tracking widget on the first screen; tracking is a header button.

## 6. Imagery and icons

Stock lifestyle photography of a parcel handover; logo is a white isometric box with a red rocket flame; simple line search icon.

## 7. Theme mapping

- `accent` = CDL blue `#3d74b2` with white labels (about 4.6:1), as on the site's header.
- Second colour: red `#fb3e3e` for the glow and reached route.
- `bg`/panels white, `text` dark blue-grey `#1b2a3a`, muted `#566474`.
- Dark variant: deep navy `#0d1622` with `#172435` panels, same blue accent.
- Radius 5px from the header buttons; Open Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1b2a3a` (14.6:1) | `#566474` (6.1:1) | `#3d74b2` / `#ffffff` (4.8:1) | `#346397` (6.2:1) |
| dark | `#0d1622` | `#172435` | `#f3f5f6` (16.6:1) | `#a0a5aa` (6.3:1) | `#3d74b2` / `#ffffff` (4.8:1) | `#6a98cc` (5.2:1) |

Changed from the draft: light `bg` `#f9fbfd` → `#ffffff`; light `text` `#111922` → `#1b2a3a`; dark `bg` `#0d141c` → `#0d1622`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `0px` → `5px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the red should be the accent for primary buttons (the site uses red for log-in, dark blue for tracking); the dark variant, which the site does not have.
