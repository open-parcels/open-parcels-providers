# Hrvatska pošta: style brief

Looked at https://www.posta.hr/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/hrvatska_posta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Clean, mostly white Croatian postal site with a black-and-yellow identity: black curved-horn logo with italic wordmark top left, black nav text with yellow underline for the active item, a bold yellow "Žuti klik" button top right, a left icon rail and a right yellow quick-access rail. The hero is a split: plain white text column (big black "Paket24") beside a bright photo with red Paket24 campaign banners. Friendly, functional, high-contrast.

## 2. Colour roles

- Brand/primary: post yellow `#fed431` (Žuti klik button, Provjerite status button, active-nav and link underlines, right quick rail); ~2–4% of the first screen, very visible.
- Secondary: Paket24 red ~`#e52521` (campaign banners and Paket24 marks only).
- Backgrounds: white `#ffffff` dominant; light greys `#f4f4f4`/`#efefef`/`#f5f5f5` for the tracking strip, cards and footer.
- Text: headings `#000000`; body `#1f1f1f` and dark brown-black `#291001`; muted grey ~`#5a5a5a` for placeholder text.
- Links: black text with a 3px yellow underline bar (no blue links visible; Bootstrap `#0d6efd` only on the hidden h1 logo link).
- Borders: almost none; the left rail has a 1px light-grey divider; cookie buttons have 1px black outlines.

## 3. Typography

- Family: PF Square Sans Pro (loaded webfont, a squarish humanist sans) for everything. Stack: `"PF Square Sans Pro", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h2 50px weight 700, line-height 56px; section h2/h3 20px weight 500, line-height 24px; nav 18px weight 500; body 16px, line-height 30px (airy); input 18px.
- Sentence case throughout; no caps.

## 4. Shape and spacing

- Buttons and inputs 6px radius; the Žuti klik header button is square-cornered; the tracking strip has a 6px top-right corner; cookie buttons square with 1px black border.
- Header 140px tall, white, no shadow or border; left icon rail ~100px; content starts at x=200; very roomy.

## 5. Components

- Header: logo left, nav (Privatni korisnici / Poslovni korisnici / Press centar / Pomoć i podrška with icon), globe + HR, yellow "Žuti klik →" button flush right.
- Left rail: grid (apps) icon, search icon, social icons at the bottom.
- Tracking: grey strip "Pratite pošiljku" with a white rounded input and a yellow "Provjerite status" button (dark label), then a row of line icons (Cjenik, Lokacije, Paketomati, Paket24).
- Right rail: yellow vertical bar with black line icons.
- Footer: light grey `#f5f5f5`, black text.

## 6. Imagery and icons

Bright lifestyle photography with red Paket24 banner graphics; thin black line icons with yellow/red accents; the curved black post-horn logo.

## 7. Theme mapping

- `accent` = post yellow `#fed431` with near-black labels (`#1f1f1f`, ~13:1), as on the site's buttons.
- `bg`/panels white, `text` `#1f1f1f`, muted `#5a5a5a`.
- Second colour: Paket24 red `#e52521` for the glow and reached map route.
- Dark variant: neutral near-black `#141414` with `#212121` panels; yellow stays the accent with a dark label.
- Radius 6px; font PF Square Sans Pro stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1f1f1f` (16.5:1) | `#5a5a5a` (6.9:1) | `#fed431` / `#1f1f1f` (11.5:1) | `#b18d01` (3.1:1) |
| dark | `#141414` | `#212121` | `#f6f6f3` (17.0:1) | `#a5a5a3` (6.5:1) | `#fed431` / `#111111` (13.2:1) | `#fee378` (12.6:1) |

Changed from the draft: light `bg` `#fffef7` → `#ffffff`; light `accent` `#ffd400` → `#fed431`; light `text` `#221f11` → `#1f1f1f`; dark `bg` `#1c190d` → `#141414`; dark `accent` `#ffd400` → `#fed431`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"PF Square Sans Pro", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `0px` → `6px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the red second colour is too loud next to the yellow; the dark variant, which the site does not have.
