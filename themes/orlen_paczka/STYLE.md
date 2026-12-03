# ORLEN Paczka: style brief

https://www.orlenpaczka.pl/ could not be seen in LibreWolf on 2026-12-02: the site showed only a maintenance page ('Serwis chwilowo niedostępny', planned works until 2:00); shots/orlen_paczka.png shows that page, not the real homepage. Values below come from the earlier draft and brand knowledge.

## 1. Overall impression

Not seen: on 2026-12-02 the site served only a plain maintenance page (light grey `#f3f4f5` background, a bold dark heading and grey body text in Inter, no branding). From the earlier draft and the ORLEN Paczka brand: a white page with red ORLEN cards and buttons and a rounded red square logo; a bright, retail-style parcel-locker brand.

## 2. Colour roles

- Brand/primary: ORLEN red `#e2231a` (logo, buttons, cards), from the earlier draft.
- Secondary: dark charcoal `#32373c`.
- Backgrounds: white; maintenance page `#f3f4f5`.
- Text: maintenance heading `#1f2326`, body `#4d4d4d` (measured today); muted ~`#5a5f63`.

## 3. Typography

- Maintenance page font: Inter (`Inter, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif`), heading 28px weight 700, body 17px. Used as the theme stack.
- Real site typography not seen.

## 4. Shape and spacing

- 8px radius from the earlier draft (buttons and cards); not re-measured.

## 5. Components

- Not seen today (maintenance page only: heading + two paragraphs).

## 6. Imagery and icons

Not seen; the logo is a rounded red square mark.

## 7. Theme mapping

- `accent` = ORLEN red `#e2231a` with white labels (~4.8:1).
- `bg`/panels white, `text` `#1f2326`, muted `#5a5f63`.
- Second colour: charcoal `#32373c`.
- Dark variant: red-tinted near-black `#170c0b` with `#261513` panels.
- Radius 8px; Inter stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1f2326` (15.8:1) | `#5a5f63` (6.5:1) | `#e2231a` / `#ffffff` (4.7:1) | `#c21e16` (6.0:1) |
| dark | `#170c0b` | `#261513` | `#f6f3f3` (17.4:1) | `#a6a09f` (6.8:1) | `#e2231a` / `#ffffff` (4.7:1) | `#ec5e58` (5.3:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `text` `#221111` → `#1f2326`; dark `bg` `#1c0e0d` → `#170c0b`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: everything: re-check against the real homepage once the maintenance ends.
