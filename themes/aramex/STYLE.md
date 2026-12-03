# Aramex: style brief

Looked at https://www.aramex.com.au/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/aramex.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bold and warm: a dark charcoal service-update strip, then a full red header + hero block with white type and a cartoon Aramex van in Christmas antlers, a tabbed white tracking bar under it, then a calm light-grey section with outline icons. Friendly, energetic but tidy.

## 2. Colour roles

- Brand/primary: Aramex red `#dc291e` (header and hero ~40% of the first screen, Track button).
- Secondary: charcoal `#3e3e40` (top strip, footer), dark `#2b2b2d`.
- Tabs: active white, inactive grey `#939597` with white text.
- Backgrounds: page `#f6f6f6`, white cards and tracking field.
- Text: `#404040` body/headings on light, white on red; footer text `#cccccc`.

## 3. Typography

- Family: Open Sans (Google Fonts); substitute `"Open Sans", "Segoe UI", Arial, Helvetica, sans-serif`. The hero headline uses a rounder display face (similar to Red Hat Display), white bold ~56px.
- Body 15px/22px; H2 30px weight 500; H3 24px weight 500.
- Sentence case for nav and buttons.

## 4. Shape and spacing

- Buttons 4–6px radius; tabs square-topped; tracking field square.
- Flat design, no shadows; thin vertical dividers between service icons.
- Content width ~1170px, comfortable whitespace.

## 5. Components

- Header: white logo on red, nav items with small caret dropdowns, Login link; no header buttons.
- Tracking widget: tabs (Track / Get a Quote / Contact) above a wide white bar with an input and a red Track button.
- Service row: outline pictograms with dividers.
- Footer: charcoal `#3e3e40`.

## 6. Imagery and icons

Cartoon illustration of the van and driver; outline black icons. The red hero is a large brand-colour block.

## 7. Theme mapping

- `accent` = `#dc291e` with white labels (darkened very slightly by the builder only if needed).
- `bg` `#f6f6f6`, panels white, `text` `#2b2b2d`, `text-soft` `#404040`.
- Second colour: charcoal `#3e3e40` for the glow and the reached map route (as the draft).
- Dark variant: neutral charcoal from the site's strip/footer instead of a red-tinted black.
- Radius 4px.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f6f6f6` | `#ffffff` | `#2b2b2d` (13.1:1) | `#5f5f61` (5.9:1) | `#dc291e` / `#ffffff` (4.8:1) | `#bd231a` (5.7:1) |
| dark | `#1d1d1f` | `#2b2b2d` | `#f6f3f3` (15.3:1) | `#a8a6a7` (5.8:1) | `#dc291e` / `#ffffff` (4.8:1) | `#e86159` (4.2:1) |

Changed from the draft: light `bg` `#fef9f8` → `#f6f6f6`; light `text` `#221211` → `#2b2b2d`; dark `bg` `#1c0e0d` → `#1d1d1f`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", Arial, Helvetica, sans-serif`; `radius` `2px` → `4px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the charcoal route colour on dark maps (low contrast on dark tiles).
