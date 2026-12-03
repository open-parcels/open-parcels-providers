# Poczta Polska: style brief

Looked at https://www.poczta-polska.pl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/poczta_polska.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Warm, accessible national-post site: a tall brick-red header band (a horizontal gradient from `#c43c2b` to deep `#7e1306`) with the white post-horn 'Poczta Polska' logo top left and white nav items, the active 'Dla Ciebie' tab cut out in white; a white sub-nav row; then a full-width Christmas photo (an older woman hugging a letter) with a frosted, round-cornered text panel carrying a bold navy headline and a red pill button; below, the parcel-tracking strip on a pale grey gradient with a long pill input joined to a red 'Sprawdź' button. Navy text, red brand, lots of rounded pills. No cookie banner appeared.

## 2. Colour roles

- Brand: Poczta Polska red `#c43c2b` (logo SVG fill, header gradient start, active slider dot), deepening to `#7e1306` at the header's right edge.
- Buttons: gradient `#a1333a` → `#bd3a2e` with white bold text.
- Text and headings: deep navy `#050049` everywhere (body colour, h1–h3, nav, input text); white on the red header.
- Backgrounds: white `#ffffff`; pale grey `#f4f4f7` in the tracking strip's gradient; the header band red.
- Borders: the tracking input has a 1px navy outline; the header has a faint shadow `rgba(0,0,0,0.16) 0 4px 4px -4px`.

## 3. Typography

- Family: 'Atkinson Hyperlegible' (the Braille Institute's open-licence legibility face) for everything. Stack: `"Atkinson Hyperlegible", "Segoe UI", Verdana, Arial, sans-serif`.
- h1 36px / 46px weight 700; h2 28px / 38px; h3 22px / 30px; nav 18px (700 for the active tab, 400 otherwise); body 16px / 24px; buttons 22px weight 700; tracking input 18px italic placeholder.
- Sentence case.

## 4. Shape and spacing

- Pills everywhere: buttons and the tracking input radius 250px / 28px; the hero text panel and the tracking strip have one large rounded corner (71px) and square others; slider dots round.
- Header 145px (logo block 200px wide in the lighter red), sub-nav ~92px; content 1200px wide.
- Medium density, large type.

## 5. Components

- Header: red gradient band with the logo block, main nav (Dla Ciebie, Dla Biznesu, Sklep, e-Poczta, Grupa, Kariera, Kontakt) and login icons; active tab white with navy bold text.
- Sub-nav: Nadaj, Zwróć, Opłać, e-Polecony, Polecony do skrzynki, Oferta, search icon.
- Hero slider: photo, frosted rounded panel with navy headline and a red gradient pill button; dots on the right.
- Tracking: 'Śledzenie przesyłki' title, long pill input with a joined red pill 'Sprawdź' button.

## 6. Imagery and icons

Warm, emotional lifestyle photography with handwritten white script overlays; white post-horn logo; small Font Awesome icons.

## 7. Theme mapping

- `accent` = Poczta Polska red `#c43c2b` with white labels (the site's buttons are white on red).
- Second colour: the navy `#050049` for the glow and reached route, and as the light `text`.
- `bg`/panels white, muted a softened navy `#55537a`.
- Dark variant: navy-black `#0b0a1f` with `#17152f` panels from the navy, same red with white labels.
- Radius 24px (between the site's pill buttons and its square cards); Atkinson Hyperlegible stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#050049` (19.0:1) | `#55537a` (7.2:1) | `#c43c2b` / `#ffffff` (5.2:1) | `#a73325` (6.7:1) | `#a73325` (6.7:1) |
| dark | `#0b0a1f` | `#17152f` | `#f4f4f7` (16.5:1) | `#a0a0a9` (7.0:1) | `#c43c2b` / `#ffffff` (5.2:1) | `#d75746` (4.6:1) | `#db6a5b` (5.4:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#d4141f` → `#c43c2b`; light `text` `#221112` → `#050049`; dark `bg` `#1c0d0e` → `#0b0a1f`; dark `accent` `#d4141f` → `#c43c2b`; dark `text` `#f6f3f3` → `#f4f4f7`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `"Atkinson Hyperlegible", "Segoe UI", Verdana, Arial, sans-serif`.
Contrast adjustments: dark accent-hover #d24332 -> #d75746 (4.5:1 as text on page and panel).

Still to judge by eye: the red header band is the strongest cue and the theme has no header colour token; whether panels should be as round as 24px; the dark variant, which the site does not have.
