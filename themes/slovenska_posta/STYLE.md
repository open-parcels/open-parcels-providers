# Slovenská pošta: style brief

Looked at https://www.posta.sk/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/slovenska_posta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Freshly redesigned, very rounded Slovak post site: a solid post-yellow header bar (`#f9bb01`) with the small black square post-horn logo, bold dark nav with chevrons (Posielanie, Prijímanie, Služby, Biznis riešenia), Podpora, Transformácia, search and account icons; a big yellow rounded hero card with an oversized black headline 'Vybavte si poštu pohodlne v…', a 'Stiahnite si aplikáciu ›' link and an image of a phone containing an isometric post office (marked 'AI'); then a row of five pale grey rounded quick-link tiles with yellow line icons (Sledovanie zásielok, Cenník, Pobočky a BalíkoBOXy, PSČ, ePodací hárok) and large rounded photo cards. The cookie dialog (white, rounded, a grey and two dark-navy buttons) sits in the middle and dims the page.

## 2. Colour roles

- Post yellow `#f9bb01`: header bar and hero card (~47% of the first screen), quick-link icons.
- Near-black `#1c2024`: all text, the logo, nav and icons.
- Pale grey `#f6f6f9`: quick-link tiles and footer.
- White page; the cookie dialog's buttons are a dark navy (seen in the screenshot only; they live in a frame the page script could not read, so no computed value).

## 3. Typography

- Family: 'sp-font-var' (the post's own variable grotesque, weights like 450/550/620). Stack: `"sp-font-var", ui-sans-serif, system-ui, "Segoe UI", sans-serif`.
- Hero h2 64px / 66px weight 620; tile titles 20px / 26px weight 600; nav 18px weight 550; body 18px / 25px.
- Sentence case.

## 4. Shape and spacing

- Very rounded: hero and photo cards ~32px, quick-link tiles 24px, pill nav hovers 999px.
- Header 64px; content 1320px (140–1460px).
- Low density, big type and big cards.

## 5. Components

- Yellow header with logo, nav dropdowns, support links, search and account icons.
- Hero card: headline, app link with chevron, illustration.
- Quick-link tiles: icon + bold label on pale grey.
- Photo cards for stories and stamps.
- Cookie dialog: grey and navy rounded buttons.

## 6. Imagery and icons

Photography and AI-generated isometric illustration; yellow outline icons; the black square post-horn logo.

## 7. Theme mapping

- `accent` = post yellow `#f9bb01` with near-black `#1c2024` labels (about 10:1), as yellow areas on the site carry black text.
- Second colour: near-black `#1c2024` for the glow and reached route.
- `bg` white, panels pale grey `#f6f6f9` like the tiles, `text` `#1c2024`, muted `#555b63`.
- Light `accent-hover` and `focus` become a dark amber, since yellow cannot be read as text on white.
- Dark variant: neutral `#131518` with `#1f2226` panels, the same yellow with dark labels.
- Radius 24px; sp-font-var stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#f6f6f9` | `#1c2024` (15.3:1) | `#555b63` (6.4:1) | `#f9bb01` / `#1c2024` (9.5:1) | `#906801` (4.7:1) | `#b38401` (3.2:1) |
| dark | `#131518` | `#1f2226` | `#f6f6f9` (15.2:1) | `#a4a5a8` (6.6:1) | `#f9bb01` / `#1c2024` (9.5:1) | `#fec51b` (10.3:1) | `#fecf43` (11.1:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `accent` `#f9bb00` → `#f9bb01`; light `text` `#221e11` → `#1c2024`; dark `bg` `#1c180d` → `#131518`; dark `accent` `#f9bb00` → `#f9bb01`; dark `text` `#f6f6f3` → `#f6f6f9`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"sp-font-var", ui-sans-serif, system-ui, "Segoe UI", sans-serif`; `radius` `12px` → `24px`.
Contrast adjustments: light accent-hover #e0a801 -> #906801 (4.5:1 as text on page and panel).

Still to judge by eye: the near-black second colour makes the reached route dark on the dark map; amber links in the light variant; the dark variant, which the site does not have.
