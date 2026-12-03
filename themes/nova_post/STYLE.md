# Nova Post: style brief

Looked at https://novaposhta.ua/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/nova_post.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bold, cinematic Ukrainian delivery brand: a powder-mint promo strip at the very top, a white header with grey nav on the left, the red wide "НОВА ПОШТА" wordmark in the centre and a pale search field on the right, then a full-bleed dark photo hero (red Christmas ornaments) with a huge white display headline, white rounded buttons with red caps labels and a tracking row with a red "ВІДСТЕЖИТИ" button. Red, black and white with photography doing the mood.

## 2. Colour roles

- Brand/primary: Nova Post red `#da291c` (`--color-red-max`; wordmark, tracking button, button labels, promo text); ~1–3% of area but very prominent.
- Secondary: deep navy `#091e42` (small UI elements), plus pastel support palette: powder mint `#b5e3d8` (top strip ~9%), pale aqua `#bdd6e6`, wheat `#efdbb2`, teal `#8fe2b0`, steel blue `#b6b8dc`, dark orange `#cc6700`.
- Backgrounds: white; search/input `#f5f7f8`; footer `#f2f2f5`.
- Text: black `#000000` for headings and body; nav and secondary `#4c5866` / `#475569`; jet `#33332f` in cards; white on the photo.
- Borders: very light `#e5e7eb`; a thin white divider on the hero.

## 3. Typography

- Families: NovaPoshta (proprietary wide display face, headings and button labels) and Inter (UI and body). Stack: `Inter, "Segoe UI", system-ui, Arial, sans-serif`.
- Hero h2 60px weight 700, line-height 72px; section h2 36px weight 700; nav 14px regular; buttons ~16px weight 700 UPPERCASE with letter-spacing; body 16px.
- Button labels in caps; everything else sentence case.

## 4. Shape and spacing

- Buttons and inputs ~8px radius; white buttons with red labels, red filled tracking button; search field softly rounded.
- Header 120px (40px promo strip + 80px white bar), no shadow or border; content left-aligned at x=40 with a full-bleed hero; airy, editorial.

## 5. Components

- Promo strip: mint, centred bold text with a red emphasis and the red cross-arrow symbol, close ×.
- Header: nav (Відправити, Отримати, Фінансові послуги, Міжнародна доставка, Бізнесу, Ще, Вакансії), centred red wordmark, pale search with a red "пошук" label, language and ВХІД login with icon.
- Hero: big white headline, white "ДЕТАЛЬНІШЕ →" button, tracking input + red "ВІДСТЕЖИТИ →" button, divider, white "СТВОРИТИ ВІДПРАВЛЕННЯ" button with a red icon.
- Floating round chat button with a robot mascot.

## 6. Imagery and icons

Cinematic, moody product/lifestyle photography; red four-arrow cross symbol; simple line icons.

## 7. Theme mapping

- `accent` = Nova Post red `#da291c` with white labels (~4.9:1), as on the tracking button.
- `bg`/panels white, `text` black, muted `#4c5866`.
- Second colour: navy `#091e42` for the glow and reached route.
- Dark variant: warm near-black `#160b0a` with `#251413` panels (the hero is dark and warm).
- Radius 8px; Inter stack (the NovaPoshta display face is proprietary).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#4c5866` (7.3:1) | `#da291c` / `#ffffff` (4.9:1) | `#ba2318` (6.3:1) |
| dark | `#160b0a` | `#251413` | `#f6f3f3` (17.5:1) | `#a59f9f` (6.8:1) | `#da291c` / `#ffffff` (4.9:1) | `#e95e54` (5.2:1) |

Changed from the draft: light `bg` `#fef9f8` → `#ffffff`; light `text` `#221211` → `#000000`; dark `bg` `#1c0e0d` → `#160b0a`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `Inter, "Segoe UI", system-ui, Arial, sans-serif`; `radius` `4px` → `8px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: whether the mint `#b5e3d8` support colour should appear (e.g. as accent-soft); caps button labels can't be expressed in tokens; the dark variant, which the site does not have.
