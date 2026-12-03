# Geniki Taxydromiki: style brief

Looked at https://www.taxydromiki.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/geniki_taxydromiki.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Greek courier Geniki Taxydromiki (www redirects to taxydromiki.com): patriotic blue-and-white. A white header with a soft shadow, the blue script "γενική" logo with a red envelope accent, blue Greek nav with chevrons and a square bright-blue "Online Παραγγελία" button; a full-width hero photo of white vans framed by Greek-flag-like blue and white curved stripes, with a translucent blue text box and a white outlined button; then a full-width pale-blue tracking field with a thick blue left bar and a magnifier. A black cookie strip sits at the bottom.

## 2. Colour roles

- Brand/primary: Geniki blue `#004fa0` (nav, logo script, curved stripes, hero box at ~85% opacity).
- Secondary: bright blue `#007eff` (Online Παραγγελία button, search icon, input left bar, chat bubble); also `#0072ce`.
- Logo red (envelope and ΤΑΧΥΔΡΟΜΙΚΗ) `#d0202e`-ish, used only in the logo.
- Backgrounds: white, light grey `#f8f8f8` (~50% measured below the fold), pale blue `#f0f7ff` (tracking field).
- Text: navy `#031445` body/headings; links `#004fa0`; muted grey `#8a8f9f` for help text; white on blue.
- Borders: tracking field 1px `#d2dae3` with a 4px `#007eff` left edge.

## 3. Typography

- Family: CF Asty Std (Greek-friendly geometric sans webfont). Stack: `"CF Asty Std", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero heading ~36px bold white; nav 17px weight 500; body 17px/20.4px; help text 15px grey.
- Sentence case Greek.

## 4. Shape and spacing

- Square: buttons, hero box, input all 0 radius; white outlined hero button 2px.
- Header 77px with `0 0 20px rgba(0,0,0,0.2)` shadow; hero full bleed; tracking field full container width (~1400px, 100–1500px). Clean, medium density.

## 5. Components

- Header: logo, Εξυπηρέτηση Πελατών ▾, Καταστήματα ▾, Αναζήτηση Αποστολής, Η Εταιρεία ▾, square blue Online Παραγγελία, language with flag.
- Hero carousel with dots, translucent blue copy box and outlined button.
- Tracking: large pale-blue input "Αναζήτηση αποστολής" with a blue left bar and magnifier icon, hint text below.
- Round blue help/chat bubble; black cookie strip with grey system buttons.

## 6. Imagery and icons

Fleet photography (white vans) with blue/white curved stripe overlays; line icons.

## 7. Theme mapping

- Light `accent` = Geniki blue `#004fa0` with white labels (about 8:1).
- Second colour: bright blue `#007eff` for the glow and reached route.
- `bg` white, panels `#f8f8f8`, `text` navy `#031445`, muted `#5f6577`.
- Dark variant: navy `#070d22` with `#111a36` panels; accent a lighter blue `#2f8fff` with navy labels.
- Radius 0px; CF Asty stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#f8f8f8` | `#031445` (17.6:1) | `#5f6577` (5.5:1) | `#004fa0` / `#ffffff` (8.0:1) | `#003d7c` (10.1:1) |
| dark | `#070d22` | `#111a36` | `#f3f5f6` (17.6:1) | `#9ea1aa` (6.6:1) | `#2f8fff` / `#031445` (5.5:1) | `#76b5ff` (8.0:1) |

Changed from the draft: light `bg` `#f7fafc` → `#ffffff`; light `text` `#111922` → `#031445`; dark `bg` `#0d141c` → `#070d22`; dark `accent` `#004fa0` → `#2f8fff`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"CF Asty Std", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the logo's red is not used anywhere in the theme; the bright `#007eff` could be the light accent if darkened slightly.
