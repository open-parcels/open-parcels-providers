# Budbee: style brief

Looked at https://www.budbee.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/budbee.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light page under a dark teal hero: a full-width photo of 3D teal hexagons (honeycomb, bee theme) with a huge white serif headline, a mint-green logo tab hanging from the top, then white and very light grey sections with dark teal serif headings. Calm, premium, Scandinavian.

## 2. Colour roles

- Brand/primary: dark teal `#18706d` (headings, links, button labels, footer text).
- Secondary: mint `#41cda5` (logo tab, highlights).
- Hero: teal hexagon photo (mid teal ~`#3f8f7c`), ~75% of the first screen.
- Backgrounds: white, light grey sections `#f5f5f5`/`#e9eeec`.
- Text: body `#333333`, headings teal, white on the hero.

## 3. Typography

- Headings: Merriweather (serif) bold, hero 86px/1.3; body and nav Poppins 16–18px weight 500.
- Substitute: `Merriweather, Georgia, serif` for headings (the theme has one font slot, so the body stack is Poppins → `"Segoe UI", system-ui`).
- Buttons: Poppins weight 900, sentence case.

## 4. Shape and spacing

- Square shapes: logo tab, section panels and buttons 0px radius; no borders or shadows.
- Header 85px transparent over the hero.
- Content width ~1170px; generous whitespace.

## 5. Components

- Header: mint logo tab left, white nav dropdown "Delivery with Budbee" and language switch.
- Sections: light-grey full-width panels with teal serif headings ("Ship with us").
- Buttons: white fill with teal heavy label ("Learn more").
- Footer: white with teal text.

## 6. Imagery and icons

3D-rendered hexagon pattern (honeycomb) in teal; phone mock-ups below. The teal hero is the big colour block.

## 7. Theme mapping

- `accent` = teal `#18706d` with white labels (6.1:1); `text-soft` teal too, `text` `#333333`.
- Second colour: mint `#41cda5` for the glow and reached map route.
- Dark variant: deep teal page `#0b2423`.
- Radius 0px as the site. The draft had mint as accent with dark labels; the site's interactive colour is the dark teal.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#747474` (4.7:1) | `#18706d` / `#ffffff` (5.9:1) | `#125350` (8.8:1) |
| dark | `#0b2423` | `#123634` | `#f3f6f5` (15.0:1) | `#9faaa9` (5.5:1) | `#18706d` / `#ffffff` (5.9:1) | `#25aba6` (4.7:1) |

Changed from the draft: light `bg` `#f9fefc` → `#ffffff`; light `accent` `#41cda5` → `#18706d`; light `text` `#11221d` → `#333333`; dark `bg` `#0d1c17` → `#0b2423`; dark `accent` `#41cda5` → `#18706d`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Poppins, "Segoe UI", system-ui, Arial, sans-serif`; `radius` `4px` → `0px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the serif headings are not representable (one font slot); consider a serif stack if the app shows headings prominently.
