# Magyar Posta: style brief

Looked at https://www.posta.hu/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/magyar_posta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Calm, green Hungarian postal site: the classic green-and-red Magyar Posta horn logo top left with small green nav links, a full-bleed seasonal photo hero (snowy mountains) behind a floating rounded light-grey nav bar, a big dark headline with a rounded green "Részletek" button and carousel dots, then pale-mint rounded quick tiles (Nyomkövetés, Irányítószám-kereső) and rounded news cards. Friendly and soft; green everywhere, red only in the logo. A cookie dialog with green buttons covers the centre of the shot.

## 2. Colour roles

- Brand/primary: Posta green `#01835b` (buttons "Részletek", cookie buttons, toggles, carousel dot, icons); ~3% plus the big buttons.
- Secondary: dark green `#1a5632` (nav links, quick-tile labels, expansion panels).
- Tint: mint `#c2edd0` (quick tiles, round icon buttons, ~5%); mid green cards.
- Backgrounds: page `#f4f4f4`; white panels/cards; nav bar translucent light grey.
- Text: `#333333` headings and body; muted ~`#5f5f5f`; white on green.
- Logo accent: red post horn (logo only).
- Borders: few; cards use `rgba(99,99,99,.2) 0 2px 8px` elevation.

## 3. Typography

- Family: Avenir (served as webfonts named roman/medium/heavy). Stack: `Avenir, "Avenir Next", "Segoe UI", Roboto, Arial, sans-serif`.
- Hero/section h3 40px weight 900 (heavy), line-height 56px; h2 28px weight 900; mega-nav 16px weight 800; top nav 14px regular; buttons 16px weight 800; body 16px/24px.
- Sentence case throughout.

## 4. Shape and spacing

- 12px radius on buttons, nav bar, quick tiles, cookie dialog and cards; round 50% icon buttons and pill toggles.
- Header ~168px (logo row 112px + floating nav bar 56px) over the hero; content width ~1280px (x 160–1440); spacious.

## 5. Components

- Header: logo, top links (Magánszemélyek, Üzleti partnerek, Karrier, Kapcsolat, ÉnPostám), right links (Bejelentkezés, Kosár, search, ENG) in white over the photo.
- Mega-nav: rounded light-grey floating bar with bold dark-green items (Küldemény feladása, Küldemény érkezése, … Webshop).
- Hero carousel: headline, sub-line, rounded green button, outlined circle dots.
- Quick tiles: mint rounded bars with green icons (Nyomkövetés = tracking, Irányítószám-kereső).
- News: rounded image cards.

## 6. Imagery and icons

Seasonal full-bleed photography with a green diagonal sweep; badge-like illustrations; Material Icons in green.

## 7. Theme mapping

- `accent` = Posta green `#01835b` with white labels (~4.9:1), as on the site's buttons.
- `bg` `#f4f4f4` with white panels; `text` `#333333`, muted `#5f5f5f`.
- Second colour: dark green `#1a5632` for the glow and reached route.
- Dark variant: green-black `#0c1a13` with `#15281e` panels.
- Radius 12px; Avenir stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f4f4f4` | `#ffffff` | `#333333` (11.5:1) | `#5f5f5f` (5.8:1) | `#01835b` / `#ffffff` (4.8:1) | `#016042` (6.9:1) |
| dark | `#0c1a13` | `#15281e` | `#f3f6f5` (16.5:1) | `#a0a7a4` (6.3:1) | `#01835b` / `#ffffff` (4.8:1) | `#02ca8c` (7.3:1) |

Changed from the draft: light `bg` `#f7fbf9` → `#f4f4f4`; light `accent` `#007a3d` → `#01835b`; light `text` `#11221a` → `#333333`; dark `bg` `#0d1c14` → `#0c1a13`; dark `accent` `#007a3d` → `#01835b`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Avenir, "Avenir Next", "Segoe UI", Roboto, Arial, sans-serif`; `radius` `8px` → `12px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the mint `#c2edd0` tint might suit `accent-soft` better than a computed one; the cookie dialog hid the middle of the hero; the dark variant, which the site does not have.
