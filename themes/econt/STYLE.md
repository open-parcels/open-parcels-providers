# Econt: style brief

Looked at https://www.econt.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/econt.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bulgarian courier Econt: light, airy, mostly white with thin type. A white app-download strip (store badges, close button), a charcoal `#212121` nav bar with the white italic "ЕКОНТ" wordmark, then a white hero with big navy and purple Cyrillic headlines, a navy outlined pill "Вижте повече" and a cut-out photo of a courier in a black Econt T-shirt. Below, a row of six thin navy line pictograms with labels (order a courier, find an office, track, calculate, prepare, buy). A cookie dialog is open in the screenshot.

## 2. Colour roles

- Brand/primary: Econt navy `#234182` (headings, pictograms, accept pill, outlined CTA; text ~78 chars measured).
- Secondary: charcoal `#212121` nav bar (~12% of the first screen) and the logo background.
- Link blue `#4877ce`; headline accent purple ~`#8e63b5` ("живота"); chat button navy `#003f85` with pink/purple accents.
- Backgrounds: white (~49%); footer `#ededed`; secondary pill `#d7d7d7`.
- Text: body `#424242`, muted `#616161`, white on charcoal.

## 3. Typography

- Family: Open Sans, mostly weight 300 (light). Stack: `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero headlines ~40–60px (light navy line, extra-bold purple line); section h2 26px/37px weight 300; feature labels 16px weight 300 navy; body 15px/24.3px; buttons 18px weight 300.
- Sentence case; the logo is heavy italic caps.

## 4. Shape and spacing

- Pill buttons (20px radius, ~40px tall); outlined CTA pill with 1px navy border; round chat bubble; dialog square-ish with a soft shadow.
- Strip 60px + nav bar 60px; content width ~1300px (150–1450px). Very light density.

## 5. Components

- App strip: text, App Store / Google Play / Huawei badges, round close.
- Nav bar: logo, menu (Услуги…), App, language (Език), account icon.
- Hero with outlined pill CTA and photo.
- Quick actions: six navy line icons with labels.
- Cookie dialog: grey and navy pill buttons, blue text links with chevrons.

## 6. Imagery and icons

Cut-out photography of couriers in black branded T-shirts; thin navy line pictograms (running courier, pin, target, calculator, box).

## 7. Theme mapping

- Light `accent` = Econt navy `#234182` with white labels (about 10:1).
- Dark `accent` = link blue `#4877ce` with white labels (about 4.6:1) so buttons stay visible on a dark page.
- Second colour: charcoal `#212121` for the glow and reached route.
- `bg`/panels white, `text` `#424242`, muted `#616161`.
- Dark variant: `#121316` with `#1e2026` panels.
- Radius 16px (the site uses pills); Open Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#424242` (10.0:1) | `#616161` (6.2:1) | `#234182` / `#ffffff` (9.8:1) | `#1b3366` (12.3:1) |
| dark | `#121316` | `#1e2026` | `#f3f4f6` (16.9:1) | `#a2a3a5` (6.4:1) | `#4474cd` / `#ffffff` (4.5:1) | `#7c9edc` (6.0:1) |

Changed from the draft: light `bg` `#f8f9fb` → `#ffffff`; light `text` `#111622` → `#424242`; dark `bg` `#0d121c` → `#121316`; dark `accent` `#234182` → `#4474cd`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
Contrast adjustments: dark accent #4877ce -> #4474cd so the #ffffff label reaches 4.5:1.

Still to judge by eye: the site's thin 300-weight type; the purple headline accent could be used for `violet`; pills vs 16px corners.
