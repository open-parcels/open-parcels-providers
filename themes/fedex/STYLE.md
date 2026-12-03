# FedEx: style brief

Looked at https://www.fedex.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/fedex.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

fedex.com from a European IP lands on the global "Select Your Location and Language" page: a solid FedEx purple `#4d148c` header bar with the white/orange FedEx logo, then a plain white page with a large light-weight heading, a short list of countries with underlined language links, a rule, and region names in spaced uppercase blue. Very sparse and corporate. A grey cookie banner with orange outlined uppercase buttons covers the bottom (page dimmed). The viewport was 1255px wide at capture (the owner's window size changed).

## 2. Colour roles

- Brand/primary: FedEx purple `#4d148c` (header, ~8% of the screen); design-token scale from `#fbf8fe` to `#240a43`, mid purples `#7e29e0`, `#944de5`.
- Secondary: FedEx orange `#ff6200` (logo 'Ex', cookie buttons; darker `#d14600`, `#ad3a00`).
- Links/info blue `#007ab7` (region links; token scale `#f5fbfe` to `#001d2e`).
- Backgrounds: white; cookie banner light grey `#f2f2f2`.
- Text: `#333333` body and headings; dark greys `#303846`, `#171b21` in tokens.
- Borders: light grey rule; orange 2px outlined buttons.

## 3. Typography

- Family: FedEx Sans (proprietary webfont), Arial fallback. Stack: `FedExSans, "Segoe UI", Arial, sans-serif`.
- H1 44px/48.4px weight 300; H2 40px/52px weight 300; region links ~14px bold UPPERCASE with wide letter spacing; body 16px/24px; cookie buttons ~18px bold UPPERCASE.
- Light-weight large headings and tracked-out caps are typical of FedEx.

## 4. Shape and spacing

- Square-ish: cookie buttons 0–2px radius with 2px orange borders; the regular fedex.com uses ~4px buttons.
- Header 75px solid purple; content width ~970px. Sparse.

## 5. Components

- Header: logo only (focus outline visible in the shot).
- Location list: country | language links (underlined), regional anchor links in blue caps.
- Cookie banner: preferences link with icon, two orange outlined uppercase buttons.

## 6. Imagery and icons

None on this page; the FedEx logotype with its hidden arrow.

## 7. Theme mapping

- Light `accent` = FedEx purple `#4d148c` with white labels (about 12:1).
- Dark `accent` = FedEx orange `#ff6200` with near-black `#171b21` labels (purple disappears on dark).
- Second colour: orange `#ff6200` for the glow and reached route.
- `bg`/panels white, `text` `#333333`, muted `#5e6470`.
- Dark variant: purple-black `#130c1d` with `#21162f` panels.
- Radius 4px; FedEx Sans stack (falls back to Segoe UI/Arial).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#5e6470` (5.9:1) | `#4d148c` / `#ffffff` (11.7:1) | `#3c106d` (14.1:1) |
| dark | `#130c1d` | `#21162f` | `#f5f3f6` (17.3:1) | `#a4a0a8` (6.7:1) | `#ff6200` / `#171b21` (5.8:1) | `#ff8e47` (7.5:1) |

Changed from the draft: light `bg` `#faf8fc` → `#ffffff`; light `text` `#191122` → `#333333`; dark `bg` `#140d1c` → `#130c1d`; dark `accent` `#671bbb` → `#ff6200`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `FedExSans, "Segoe UI", Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: only the location chooser could be seen (no tracking widget); orange vs purple for primary buttons — fedex.com's own CTAs are orange.
