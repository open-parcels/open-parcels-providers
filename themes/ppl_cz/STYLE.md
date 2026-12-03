# PPL: style brief

Looked at https://www.ppl.cz/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/ppl_cz.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bold, all-blue Czech parcel brand (PPL, a DHL company): the whole first screen is a saturated blue photo hero — a person hanging upside down in an aerial-yoga silk holding a PPL box — with the white italic PPL logo plus a small DHL tag top left, white nav links centred, search and language icons right. Left side: a large white headline 'Flexibilní doručování ve vašich rukou', a translucent blue rounded panel with a white tracking input and a joined blue gradient button 'Vyhledat zásilku', and three white icon links (Poslat, Změnit doručení, Vrátit). The OneTrust cookie bar (white, three red DHL-style buttons) covers the bottom.

## 2. Colour roles

- Brand PPL blue `#004b93` (logo, button gradient end, link text), lighter `#2574c3` (gradient start, ~1%), deep navy `#02213f` in the logo.
- The hero photo is a monochrome royal blue around `#1e5fc8`; white text on it.
- DHL accents only in the small DHL tag (`#ffcc00`, `#d40511`) and the cookie buttons (`#d40511` with white labels, 2px radius).
- Text: `#171717`/`#333333` on white, `#2c3034` inputs; footer light blue-grey `#f2f6f9`.

## 3. Typography

- Family: 'Roboto' webfont. Stack: `Roboto, "Segoe UI", Arial, sans-serif`.
- h1 48px / 50.4px weight 700; carousel h2 34px / 40px weight 700; nav 16px weight 500; buttons 16px weight 500; body 16px / 24px.
- Sentence case.

## 4. Shape and spacing

- Rounded: tracking panel and buttons 16px, nav hover pills 20px, round icon buttons; cookie buttons square-ish (2px).
- Transparent 64px header over the hero; content 1360px (120–1480px).
- Low density, one strong hero.

## 5. Components

- Header: logo with DHL tag, nav (Zásilky, Výdejní místa, Pro firmy, O nás, Podpora), search and globe icons.
- Hero tracking box: translucent blue panel, white input with magnifier, blue gradient button, three quick actions with outline icons.
- Carousel of banners below (each with white h2 on blue).
- Footer on `#f2f6f9`.

## 6. Imagery and icons

Staged, surreal studio photography in monochrome PPL blue; white outline icons; the italic speed-line PPL wordmark.

## 7. Theme mapping

- `accent` = PPL blue `#004b93` with white labels (about 8.9:1), as on the tracking button.
- Second colour: the lighter button blue `#2574c3` for the glow and reached route.
- `bg`/panels white, `text` `#171717`, muted `#595d62`.
- Dark variant: navy `#04172b` with `#0c2540` panels; accent the lighter `#2574c3` with white labels.
- Radius 16px; Roboto stack.
- The draft used DHL red `#d40511`; on ppl.cz red appears only in the DHL tag and the third-party cookie bar, so the accent is now PPL blue.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#171717` (17.9:1) | `#595d62` (6.6:1) | `#004b93` / `#ffffff` (8.6:1) | `#00396f` (11.6:1) | `#00396f` (11.6:1) |
| dark | `#04172b` | `#0c2540` | `#f2f6f9` (14.8:1) | `#9ca6af` (6.5:1) | `#2574c3` / `#ffffff` (4.8:1) | `#3f8ddc` (4.6:1) | `#5198de` (5.3:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#d40511` → `#004b93`; light `text` `#221112` → `#171717`; dark `bg` `#1c0d0e` → `#04172b`; dark `accent` `#d40511` → `#2574c3`; dark `text` `#f6f3f3` → `#f2f6f9`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Segoe UI", Arial, sans-serif`; `radius` `4px` → `16px`.
Contrast adjustments: dark accent-hover #2677cd -> #3f8ddc (4.5:1 as text on page and panel).

Still to judge by eye: the site is almost entirely saturated blue and the theme keeps a white page; the dark variant, which the site does not have.
