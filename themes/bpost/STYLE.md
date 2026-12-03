# bpost: style brief

Looked at https://www.bpost.be/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/bpost.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light and tidy Belgian postal site: white header with a thin red rule, a grey secondary nav with a search box, a warm photo hero (St Nicholas) with white headline and a red button, and a big white tool card (Track & Trace, Find Bpost, Calculate, Shipping label) overlapping the hero. Calm, friendly, red-and-grey.

## 2. Colour roles

- Brand/primary: bpost red `#ef2637` (2px header rule, buttons, links, icons; ~3%).
- Secondary: warm greys `#5a5a5f` (headings, footer), `#717176` (body), `#777777`.
- Backgrounds: white page and cards; footer `#5a5a5f`.
- Text: headings `#5a5a5f`, body `#717176`, links red without underline.
- Borders: inputs `#ced4da`/`#dee2e6`; dashed dividers between the tool tabs.

## 3. Typography

- Family: Ubuntu (Google Fonts); substitute `Ubuntu, "Segoe UI", Arial, sans-serif`.
- H1 40px weight 500 (line 48px); H2 32px weight 500; body 14px/21px; card text weight 300.
- Sentence case for nav and buttons.

## 4. Shape and spacing

- Buttons and inputs 4px; product cards 8px with `rgba(0,0,0,0.1) 0 4px 12px` shadow; tool card has a soft shadow and a red top border on the active tab.
- Header 85px with a 2px red bottom border.
- Content width ~1150px; airy.

## 5. Components

- Header: logo left; My Bpost, Residential and language dropdowns right with red chevrons.
- Sub-nav: grey text links, eShop with a cart icon, search input with a red magnifier.
- Buttons: red fill, white label ("Get your letter ready"), red square arrow button in the tracking form.
- Tracking widget: tabs with teal line icons, barcode and postcode inputs, QR code to the app.

## 6. Imagery and icons

Warm lifestyle photography; thin teal/blue outline icons in the tool tabs; no large flat brand blocks.

## 7. Theme mapping

- `accent` = `#ef2637`; white labels need 4.5:1, so the builder darkens it slightly (see adjustments).
- `bg`/panels white; `text` a darker version of the site grey (the site's `#717176` body is only 4.8:1, so it is `muted` only); `text-soft` `#5a5a5f`.
- Second colour: bpost grey `#5a5a5f` for the glow and the reached map route.
- Dark variant: neutral charcoal instead of the draft's red-tinted black.
- Radius 4px.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#3c3c40` (11.0:1) | `#6b6b70` (5.3:1) | `#e71024` / `#ffffff` (4.7:1) | `#c60e1f` (6.0:1) |
| dark | `#1b1b1d` | `#2a2a2d` | `#f6f3f3` (15.6:1) | `#a7a5a6` (5.8:1) | `#e71024` / `#ffffff` (4.7:1) | `#f34c5b` (4.1:1) |

Changed from the draft: light `bg` `#fef8f9` → `#ffffff`; light `accent` `#e0262b` → `#e71024`; light `text` `#221111` → `#3c3c40`; dark `bg` `#1c0d0e` → `#1b1b1d`; dark `accent` `#e0262b` → `#e71024`; `font` `"Ubuntu", "Segoe UI", Arial, sans-serif` → `Ubuntu, "Segoe UI", Arial, sans-serif`; `radius` `2px` → `4px`.
Contrast adjustments: light accent #ef2637 -> #e71024 so the #ffffff label reaches 4.5:1; dark accent #ef2637 -> #e71024 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the slightly darkened red versus the logo's bright red.
