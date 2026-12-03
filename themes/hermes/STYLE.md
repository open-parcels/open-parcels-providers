# Hermes: style brief

Looked at https://www.myhermes.de/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/hermes.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Friendly, light German parcel shop: a cyan-blue utility strip (Privatkunden / Geschäftskunden tabs), a white header with the italic Hermes wordmark and speed-lines left, then a big boxed hero carousel with a solid Hermes-blue text panel next to a photo, a light-grey calculator band with rounded inputs and an orange "Paketschein erstellen" button, and photo teaser cards. Blue dominates, orange is the call-to-action colour, dark grey `#3c3c41` anchors the footer.

## 2. Colour roles

- Brand/primary: Hermes blue `#0091cd` (top strip, hero panel, nav active, h2/h3 headings, "Mein Konto" button); ~5% of the screen plus the hero block.
- Secondary/CTA: orange `#e9530e` (Paketschein erstellen, cookie Akzeptieren/Ablehnen buttons) ~1%.
- Light blue `#cce9f5` and `#b2def0` for info tints.
- Backgrounds: white `#ffffff` (29%), light grey band `#ebebec` (53% incl. hero frame), soft greys `#f5f5f6` / hover `#f1f1f2`.
- Text: body `#333333`, UI/headings grey `#3c3c41`, muted `#9d9da0` (decorative only), warm grey `#9f968a` captions; white on blue.
- Footer: dark grey `#3c3c41`.
- Status: success `#6ea528`, green `#5aba53`, warning `#dca000`, danger `#a50005`.
- Borders: inputs 1px `#c4c4c6`; dividers `#e2e2e3`.

## 3. Typography

- Families: "MarselisOT" (headings, nav, buttons; a squarish humanist slab-like sans) and "Circular Hermes Web Regular" (body). Stack: `"Circular Hermes Web Regular", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`.
- Hero headline ~36px bold white on blue; h2 24px/31px weight 700 in blue; h3 20px/26px weight 400 in blue; nav 18px weight 400; body 16px/24px; inputs 14.4px weight 600.
- Sentence case throughout; no caps.

## 4. Shape and spacing

- Buttons and inputs 8px radius; Mein Konto button ~4px; carousel arrows small rounded squares.
- Header 88px below a 40px blue strip, no shadow or border.
- Content width ~1200px centred (200px margins at 1600px); hero is a boxed 1200×384 block, not full-bleed.
- Moderate density; flat, no shadows on cards.

## 5. Components

- Header: blue utility strip with contrast toggle and white/blue customer-type tabs; white row with logo, nav (Start, Versenden, Empfangen, Preise, Service with chevrons) and a filled blue "Mein Konto" button plus cart icon.
- Hero carousel: left half solid blue with white bold headline, sub-line and "Jetzt versenden ›" link; right half photo; tab bar below (Paketschein, PaketShop finden) in white/dark grey.
- Price calculator band: destination select and dimension inputs (white, 8px, grey border) and an orange full-width CTA.
- Teaser cards: photos with blue headlines below.
- Footer: dark grey `#3c3c41`.

## 6. Imagery and icons

Soft, natural lifestyle photography with blue Hermes boxes; thin line icons (user, cart, chevrons). The logo's speed lines echo the blue gradient.

## 7. Theme mapping

- `accent` = Hermes blue `#0091cd` with white labels (site uses white on blue; white is 3.6:1 so build.py darkens the accent slightly to reach 4.5:1).
- Second colour: orange `#e9530e` for the glow and reached route.
- `bg`/panels white, `text` `#3c3c41`, muted `#5f5f64`.
- Dark variant: neutral graphite `#1b1c20` / `#28292e` from the footer grey.
- Radius 8px; Circular stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#3c3c41` (11.0:1) | `#5f5f64` (6.3:1) | `#007db4` / `#ffffff` (4.6:1) | `#006490` (6.5:1) |
| dark | `#1b1c20` | `#28292e` | `#f3f5f6` (15.6:1) | `#a5a7a9` (6.0:1) | `#007db4` / `#ffffff` (4.6:1) | `#00affb` (5.9:1) |

Changed from the draft: light `bg` `#f7fcfe` → `#ffffff`; light `accent` `#0091cd` → `#007db4`; light `text` `#111d22` → `#3c3c41`; dark `bg` `#0d171c` → `#1b1c20`; dark `accent` `#0091cd` → `#007db4`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Circular Hermes Web Regular", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`; `radius` `4px` → `8px`.
Contrast adjustments: light accent #0091cd -> #007db4 so the #ffffff label reaches 4.5:1; dark accent #0091cd -> #007db4 so the #ffffff label reaches 4.5:1.

Still to judge by eye: whether orange (the real CTA colour) should be the accent instead of blue; the slightly darkened blue; the dark variant, which the site does not have.
