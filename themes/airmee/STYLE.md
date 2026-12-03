# Airmee: style brief

Looked at https://www.airmee.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/airmee.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light, calm and very graphic: a Swedish design-studio look with a big soft lavender hero, a single huge white pill reading "Track your delivery →", white sections below and large black grotesque type. Few elements, a lot of space, playful pill shapes, a lemon-yellow pop.

## 2. Colour roles

- Brand/primary: lemon yellow `#fff066` (Support pill, cookie bar Close link; <1% but the only colour).
- Signature backdrop: lavender grey `#bfc0d2` (hero, ~59% of the first screen).
- Backgrounds: white `#ffffff` sections and pills; black `#000000` cookie bar.
- Text: black `#000000` headings and body; white nav text on the lavender hero; secondary heading line in grey (about `#8a8a8a`).
- No links in body colour other than black; no status colours visible.

## 3. Typography

- Family: Unica77 LL (Lineto, licensed) plus Unica77 Mono for small labels ("THE AIRMEE APP"); substitute `"Helvetica Neue", Helvetica, Arial, system-ui, sans-serif`.
- Body ~17.8px/1.2; nav 15.6px weight 400 with a grey second line; tracking pill label 40px weight 400; section headline ~40px weight 400, tight leading.
- Weight stays 400 everywhere; small labels in mono uppercase; nav and buttons in sentence case.

## 4. Shape and spacing

- Pills everywhere: header buttons fully rounded, the tracking pill 155px radius (fully round ends).
- No borders and no shadows; flat colour fields.
- Very airy: hero ~330px tall with one element, content width ~1600px with wide side margins.

## 5. Components

- Header: white wordmark left on lavender, five icon+two-line nav items in white, right a white `For carriers` pill and a yellow `Support` pill (black labels).
- Primary action: the oversized white "Track your delivery →" pill (opens tracking).
- Cookie bar: full-width black strip, white text, yellow `Close` text button.
- No cards or inputs on the first screen.

## 6. Imagery and icons

Phone mock-ups and app screenshots below the hero; small white outline icons in rounded squares in the nav. Large flat brand-colour block (the lavender hero) instead of photos.

## 7. Theme mapping

- `accent` = lemon `#fff066` with black labels (18.9:1), as on the Support pill.
- `bg` and panels white, `text` black, `muted` mid grey.
- Second colour: lavender `#bfc0d2` for the glow and the reached map route.
- `focus` black (yellow is too light for a 3:1 ring on white).
- Dark variant: near-black neutral page `#0d0d10`, white text, same yellow accent with black labels.
- Radius 24px for the pill feel.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#6b6b6b` (5.3:1) | `#fff066` / `#000000` (17.9:1) | `#000000` (21.0:1) |
| dark | `#0d0d10` | `#1c1c22` | `#ffffff` (19.4:1) | `#a8a8a9` (7.1:1) | `#fff066` / `#000000` (17.9:1) | `#fff7ad` (15.5:1) |

Changed from the draft: light `bg` `#fffffa` → `#ffffff`; light `text` `#222111` → `#000000`; dark `bg` `#1c1a0d` → `#0d0d10`; dark `text` `#f6f6f3` → `#ffffff`; `font` `"Helvetica Neue", Helvetica, Arial, sans-serif` → `"Unica77 LL TT", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the lavender glow strength; whether 24px is too round for panels (pills suit buttons more than cards).
