# Ukrposhta: style brief

Looked at https://www.ukrposhta.ua/ua in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/ukrposhta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bright, modern Ukrainian post site (redirects to /ua; a yellow logo preloader shows for a few seconds first, so the shot was retaken after it cleared): a white header with the yellow horn + black 'УКРПОШТА' logo, small grey sub-brand links (Постмарк, Аптека, E-Export), language, an eye (accessibility) button and a yellow 'Увійти' button with a navy label; a white nav row with chevrons; then a full-width yellow slider (`#ffbe0c`) with a big white bold headline 'Укрпошта Маркет', navy subline, white dots, a phone mock-up of the marketplace, and a white rounded tracking field with a bold navy 'Відстежити'; four white rounded action cards overlap the yellow's lower edge (Розрахувати, Оформити, Знайти індекс, Передплатити) with grey line icons; below, a huge navy 'Поштові…' heading and white cards with blue-violet 3D illustrations. The cookie bar (white, a dark-navy 'Погоджуюсь' button) covers the bottom.

## 2. Colour roles

- Ukrposhta yellow `#ffbe0c` (slider band, logo mark), `#ffbb00` for the login button; ~45% of the first screen.
- Navy `#0e2f4b`: headings, button labels, cookie button, tracking button text (972 characters).
- Slate `#476176`: body text (the most used text colour); light grey `#99a2aa` / `#8aa3b9` for links and sub-brands.
- Backgrounds: white, light grey `#f8f8f8` sections, cream `#fffbf1`; footer dark brown-grey `#272320`.

## 3. Typography

- Families: 'Rubik' (Regular/Bold) for content, 'Ukrposhta Regular' for header links, 'Open Sans' in places. Stack: `Rubik, "Segoe UI", "Open Sans", Arial, sans-serif`.
- Slider h2 44px / 60px bold white; section headings ~64px navy bold; nav 16px; body 16px / 20px; card labels 18px bold grey.
- Sentence case.

## 4. Shape and spacing

- Rounded: tracking field and cards ~10px, login button 6px; slider square full-width.
- Header 60px + nav 64px; content 1170px (215–1385px).
- Medium density.

## 5. Components

- Header: logo, sub-brand links, language, accessibility toggle, yellow login button.
- Nav row with dropdowns (Трекінг, По Україні, Міжнародна доставка, Фінансові послуги, Сервіси, Бізнесу, Філателія, Інше).
- Yellow slider with tracking field; four overlapping action cards.
- Service cards with isometric illustrations; navy cookie button.

## 6. Imagery and icons

Product mock-ups and soft blue-violet isometric 3D illustrations; thin grey line icons; the yellow horn mark.

## 7. Theme mapping

- `accent` = Ukrposhta yellow `#ffbe0c` with navy `#0e2f4b` labels (about 9:1), exactly as the login button.
- Second colour: navy `#0e2f4b` for the glow and reached route.
- `bg`/panels white, `text` navy `#0e2f4b`, muted slate `#476176`.
- Light `accent-hover` and `focus` become a dark amber, since yellow cannot be read as text on white.
- Dark variant: navy-black `#0a1622` with `#132536` panels, the same yellow with navy labels.
- Radius 10px; Rubik stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0e2f4b` (13.8:1) | `#476176` (6.5:1) | `#ffbe0c` / `#0e2f4b` (8.3:1) | `#986900` (4.8:1) | `#c08900` (3.1:1) |
| dark | `#0a1622` | `#132536` | `#f8fafb` (15.4:1) | `#a2a8ad` (6.7:1) | `#ffbe0c` / `#0e2f4b` (8.3:1) | `#ffc62b` (10.3:1) | `#ffd153` (11.2:1) |

Changed from the draft: light `bg` `#f4f3ed` → `#ffffff`; light `accent` `#ffcc00` → `#ffbe0c`; light `text` `#221f11` → `#0e2f4b`; dark `bg` `#1c190d` → `#0a1622`; dark `accent` `#ffcc00` → `#ffbe0c`; dark `text` `#f6f6f3` → `#f8fafb`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Rubik, "Segoe UI", "Open Sans", Arial, sans-serif`; `radius` `4px` → `10px`.
Contrast adjustments: light accent-hover #f2b100 -> #986900 (4.5:1 as text on page and panel).

Still to judge by eye: the navy reached route on the dark map; amber links in the light variant; the dark variant, which the site does not have.
