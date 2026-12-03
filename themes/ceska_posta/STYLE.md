# Česká pošta: style brief

Looked at https://www.ceskaposta.cz/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ceska_posta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Busy, utilitarian national post portal in the Czech postal colours: white page, the yellow post-horn logo with a navy "Česká pošta" wordmark, a bright yellow full-width mega-menu bar, a navy tracking box next to a promo carousel, a row of yellow icon tiles for services, and a navy vertical quick-action rail on the right. Dense and functional; navy and yellow carry everything.

## 2. Colour roles

- Brand/primary: post navy `#002776` (tracking box, right quick-action rail, nav text, logo wordmark), about 16% of the first screen.
- Secondary: post yellow `#fece22` (menu bar, service tile row, search button, cookie accept button; gradients to ~`#f6b91a`), about 15% visually.
- Supporting blue `#3261c0` (site's `--primary`/`--secondary` token, cookie banner `#396ace`); orange `#fa5e2a` for promo CTA ("Zjistit více").
- Backgrounds: white `#ffffff`; footer and lower page light grey `#eef0f2` (29% of the first screen).
- Text: body/headings `#141b31`; navy `#002776` for links and nav; light `#e7edf5` on navy.
- Status tokens: success `#0daa57`, warning `#fa5e2a`, error `#ec221f`, info `#0299e4`.
- Borders: inputs 1px `#888d9f`; news box 1px light grey; tile dividers thin light yellow.

## 3. Typography

- Family: Open Sans (webfont) throughout; stack `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Body 13px/1.4 (18.2px), small and dense; utility links 14px weight 600 navy; menu bar ~17px weight 700 navy; tracking box title ~14px bold white; rail labels 11px weight 600; promo headline large rounded heavy display type in the banner art.
- Sentence case; links underlined in tiles and news.

## 4. Shape and spacing

- 4px radius on buttons, inputs and boxes; the right rail has 4px only on outer corners; tiles square inside a 4px container.
- Header 98px plus ~42px menu bar; no shadows, flat colour blocks; content width ~985px (x≈308–1292) plus the 72px rail.
- Dense, information-heavy layout.

## 5. Components

- Header: logo left, outlined search input (4px, grey border) centre, person icon + Přihlásit se / Zaregistrovat / EN in navy right.
- Menu: full-width yellow bar with bold navy items and chevrons, separated by thin dividers.
- Tracking: navy box "Sledovat zásilku" with white input and yellow "Vyhledat" button (navy label).
- News list in a bordered white card with dates and underlined navy links.
- Promo carousel with dot pager; yellow tile row of 8 line-icon service links; navy vertical rail (Sledovat zásilku, Vyhledat pobočku, Poslat zásilku, Kalkulátor zásilek, Poslat balík).
- Footer: light grey `#eef0f2`, four link columns with vertical dividers; cookie banner in blue `#396ace` with yellow accept button.

## 6. Imagery and icons

Flat, colourful vector illustrations in promos; thin navy line icons on yellow tiles and white line icons on the navy rail; the yellow post horn as the brand mark.

## 7. Theme mapping

- `accent` = post navy `#002776` with white labels (14.6:1), as on the tracking box and rail; dark mode uses the site's lighter blue `#3261c0` with white.
- Second colour: post yellow `#fece22` for the glow and the reached route.
- `bg`/panels white, `text` `#141b31`, muted `#555b6e`.
- Dark variant: navy-black `#0a1022` with `#141d36` panels.
- Radius 4px; Open Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#141b31` (17.1:1) | `#555b6e` (6.8:1) | `#002776` / `#ffffff` (13.5:1) | `#001b52` (16.4:1) |
| dark | `#0a1022` | `#141d36` | `#f3f4f7` (17.2:1) | `#9fa2aa` (6.5:1) | `#3261c0` / `#ffffff` (5.8:1) | `#6389d6` (4.8:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `accent` `#ffcc00` → `#002776`; light `text` `#221f11` → `#141b31`; dark `bg` `#1c190d` → `#0a1022`; dark `accent` `#ffcc00` → `#3261c0`; dark `text` `#f6f6f3` → `#f3f4f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether yellow (with navy labels) should be the button colour, as on the site's search/accept buttons; the yellow glow strength; the dark variant, which the site does not have.
