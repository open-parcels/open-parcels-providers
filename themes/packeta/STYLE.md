# Packeta: style brief

Looked at https://www.packeta.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/packeta.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

The global entry page of the Czech Packeta (Zásilkovna) network: one full-screen photo of a parcel sorting hall washed in Packeta red, the white box-icon "Packeta" logo top left, a spaced-out uppercase kicker, a huge light Ubuntu headline "Welcome to Packeta / Worldwide parcel delivery" in white, and two pale square buttons with red labels (Visit our Global website, Select country). A small cookie box with red outlined buttons sits on top. Very red, very simple.

## 2. Colour roles

- Brand/primary: Packeta red `#ba1b02` (`--primary-500`; full-screen colour overlay, button labels, cookie outlines); scale `#fcf4f2` (50) … `#a71802` (600) … `#540c01` (900).
- Secondary/neutral: beige scale `#f9f7f4`–`#8b7966` (`--beige-*`, warm support colour, `#c4ab8f` at 500).
- Backgrounds: white; pale red `#fcf4f2` for buttons; greys `#f8f8f8`/`#f4f4f4`.
- Text: `#202020` (`--base-black`); muted `#707070` (`--grey-700`); white on the red photo.
- Borders: 1px red on outlined cookie buttons.

## 3. Typography

- Families: Ubuntu (headings, display) and Roboto (body, buttons). Stack: `Ubuntu, Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Display h2 80px weight 400, line-height 91px; h1 56px weight 400 ("Choose our entity"); kicker ~14px UPPERCASE with wide letter-spacing; buttons 16px weight 500; body 16px/24px.
- Light, regular-weight display type rather than bold.

## 4. Shape and spacing

- Square corners (0px) on buttons and the cookie box; buttons have a slight drop shadow.
- No visible header bar: logo floats on the photo (header area 217px); centred content; minimal.

## 5. Components

- Logo top left in white.
- Hero: red-tinted photo with kicker, two-line display headline and two pale-red buttons with red labels.
- Below the fold: "Choose our entity" country selection.
- Cookie box: white with red outlined buttons (Accept all, Deny, No, adjust).

## 6. Imagery and icons

Duotone red photography of logistics operations; the isometric box logo.

## 7. Theme mapping

- `accent` = Packeta red `#ba1b02` with white labels (~6.6:1); dark mode uses a lighter `#d63a20`.
- `bg`/panels white, `text` `#202020`, muted `#707070`.
- Second colour: beige `#c4ab8f` (the brand's support scale) for the glow and reached route.
- Dark variant: red-black `#170b09` with `#261512` panels.
- Radius 0px; Ubuntu/Roboto stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#202020` (16.3:1) | `#707070` (5.0:1) | `#ba1b02` / `#ffffff` (6.5:1) | `#971602` (8.6:1) |
| dark | `#170b09` | `#261512` | `#f6f4f3` (17.6:1) | `#a6a09f` (6.8:1) | `#d63a20` / `#ffffff` (4.7:1) | `#e66c57` (5.5:1) |

Changed from the draft: light `bg` `#faedeb` → `#ffffff`; light `text` `#221311` → `#202020`; dark `bg` `#1c0f0d` → `#170b09`; dark `accent` `#ba1b02` → `#d63a20`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Ubuntu, Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `0px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: this is only the global landing page (country sites look richer); the beige second colour is a guess at the support palette's role; the dark variant, which the site does not have.
