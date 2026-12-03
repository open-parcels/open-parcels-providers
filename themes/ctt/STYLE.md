# CTT: style brief

Looked at https://www.ctt.pt/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ctt.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Portuguese post (ctt.pt redirects to /particulares/index): bold and simple. A full-bleed deep red campaign hero (textured burgundy-red photo with a smiling woman) carries a white boxed navigation bar with the red lowercase "ctt" wordmark; white headline in a light humanist face, square red buttons, and a white tracking card overlapping the hero's bottom edge. Below, white content. Red + charcoal + white only; square-cornered, crisp, typographic.

## 2. Colour roles

- Brand/primary: CTT red `#df0024`: logo, all filled buttons ("Aderir já", "Pedir contacto", "Pesquisar", cookie accept), outlined cookie buttons, chat bubble, tracking target icon, accessibility badge.
- Hero background: campaign photo in deep red/burgundy (~`#9a1619` to `#6e0f12`), not a CSS colour.
- Backgrounds: white `#ffffff` (~52% measured) for nav box, tracking card and content.
- Text: headings/nav charcoal `#3b3b3b`; body grey `#696969`; `#333333` in places; white on the hero.
- Links: red `#df0024`, underlined in the cookie text.
- Borders: inputs 1px `#d8d8d8`; outlined buttons 2px red.

## 3. Typography

- Family: Acto (CTT's licensed corporate face, `acto_cttbook`/`acto_cttmedium`) with Helvetica Neue fallback. Theme stack: `"Helvetica Neue", Helvetica, Arial, sans-serif` (Acto is not freely available).
- h1 48px/57.6px (medium cut, weight 400); hero/section h2 38px/45.6px book weight; nav 18px medium; buttons 18px medium; body 18px/27px.
- Utility nav (PARTICULARES, EMPRESAS, GRUPO CTT, BLOG) UPPERCASE small; everything else sentence case.

## 4. Shape and spacing

- Fully square: buttons, inputs, nav box, cards all 0 radius; only the chat button, accessibility badge and promo sticker are circles.
- Nav box 80px tall floating on the hero inside a ~1250px container (175–1425px at 1600px); tracking card with a soft wide shadow.
- Medium density with big hero type.

## 5. Components

- Top utility row on the hero (white uppercase links, PT language picker).
- Main nav: white box with wordmark, Enviar, Receber, Filatelia, Dinheiro e seguros, Pagamentos, Alarmes, Loja, and three line icons (search, tools, account).
- Hero carousel with vertical dot pager on the right; two red square buttons.
- Tracking card "Seguir objeto" with target icon, a grey-bordered input "Introduzir o código de envio" joined to a red "Pesquisar" button, example code RD123456789PT.
- Cookie panel: white with red filled and red outlined buttons.

## 6. Imagery and icons

Campaign photography on rich red backgrounds; simple line icons in charcoal or red; the lowercase "ctt" wordmark.

## 7. Theme mapping

- `accent` = CTT red `#df0024` with white labels (about 5:1), exactly as on the site.
- `bg`/panels white, `text` `#3b3b3b`, muted `#696969`.
- Second colour: charcoal `#3b3b3b` for the glow and reached route (the site has no second hue).
- Dark variant: warm near-black `#161012` with `#231a1c` panels, same red.
- Radius 0px; Helvetica Neue stack in place of Acto.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#3b3b3b` (11.2:1) | `#696969` (5.5:1) | `#df0024` / `#ffffff` (5.0:1) | `#bb001e` (6.7:1) |
| dark | `#161012` | `#231a1c` | `#f6f3f4` (17.1:1) | `#a5a1a3` (6.7:1) | `#df0024` / `#ffffff` (5.0:1) | `#ff274a` (4.6:1) |

Changed from the draft: light `bg` `#f4eff0` → `#ffffff`; light `text` `#221113` → `#3b3b3b`; dark `bg` `#1c0d10` → `#161012`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Helvetica Neue", Helvetica, Arial, sans-serif`; `radius` `4px` → `0px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the dark variant; whether a deep burgundy from the hero should be the second colour instead of charcoal.
