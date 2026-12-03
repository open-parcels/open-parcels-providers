# Delhivery: style brief

Looked at https://www.delhivery.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/delhivery.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Indian logistics giant with a stark, techy black-white-red look. A near-black `#101218` header bar with the white geometric DELHIVERY wordmark (a red notch in the 'D'), white nav and an outlined white "Ship Now" dropdown; a pale pink `#fee2e2` news ticker with a red underline; then an edge-to-edge aerial photo of a giant warehouse (DELHIVERY painted on the roof) with an italic white headline whose middle words are red. A white tracking card floats on the right. Red appears only as small squares, notches and highlight words.

## 2. Colour roles

- Brand: near-black `#101218` (header, primary buttons "Get OTP", active segmented tab, cookie accept; ~14% of the first screen) and signal red `#ff3131` (headline highlight, bullet squares, logo notch, ticker underline; <1%).
- Backgrounds: white `#ffffff` (~60%), pink ticker `#fee2e2` (~6%), cool grey `#f0f4f7`, `#e4e4e7` secondary buttons.
- Text: body zinc `#27272a`; slate `#2d4156`, `#3d445c`, muted `#525b7a`; placeholder `#525b7a` at 50%; white on dark.
- Borders: `#eeeeee` hairlines, `#e4e4e7` card/input borders; red `#ef4444` underline on the active tab.
- Links: blue `#2563eb` (rare).

## 3. Typography

- Families: IBM Plex Sans for body/headings, Archivo for display (italic hero) and buttons. Stack: `"IBM Plex Sans", Archivo, "Segoe UI", system-ui, Roboto, Arial, sans-serif`.
- Hero h1 40px/48px Archivo italic weight 400; section h2 32px/40px weight 400; nav ~18px weight 400 white; tracking card title 26px with bold first word; buttons 14px weight 600; body 16px/24px.
- Sentence case; the wordmark is uppercase custom lettering.

## 4. Shape and spacing

- Buttons 3–4px radius (cookie buttons 6px); segmented control square-cornered with 1px borders; tracking card square with a light shadow; inputs 4px.
- Header ~98px flat black; ticker ~48px. Content nearly full width (24px gutters on the hero). Medium density.

## 5. Components

- Header: wordmark left; Services, Solutions, Partner, Company, Investors, Track, Support; white outlined "Ship Now" select.
- Scrolling pink update ticker with a red square marker and "UPDATES:" label.
- Tracking card: tabs Track order / Ship order (active underlined red), title, segmented control (Mobile, AWB, Order Id, LRN; active black), input, full-width black "Get OTP" button, app store badges.
- Cookie box: white with black Accept and grey Reject.

## 6. Imagery and icons

Large aerial operations photography (warehouses, trucks) darkened on the left for text; small red squares as bullets; minimal icons.

## 7. Theme mapping

- Light `accent` = near-black `#101218` with white labels, matching the site's buttons and segmented control; dark `accent` = red `#ff3131` with `#101218` labels (dark buttons would vanish on a dark page).
- Red `#ff3131` drives glow and the map route; reached route `#101218`.
- `bg`/panels white, `text` `#27272a`, muted `#525b7a`.
- Dark variant: blue-black `#0b0c10`, panels `#171920`.
- Radius 4px; IBM Plex Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#27272a` (14.9:1) | `#525b7a` (6.7:1) | `#101218` / `#ffffff` (18.7:1) | `#2d3140` (12.9:1) |
| dark | `#0b0c10` | `#171920` | `#f6f3f3` (17.7:1) | `#a1a0a1` (6.7:1) | `#ff3131` / `#101218` (5.1:1) | `#ff7878` (6.9:1) |

Changed from the draft: light `bg` `#fef8f8` → `#ffffff`; light `accent` `#ea131b` → `#101218`; light `text` `#221111` → `#27272a`; dark `bg` `#1c0d0e` → `#0b0c10`; dark `accent` `#ed1c24` → `#ff3131`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"IBM Plex Sans", Archivo, "Segoe UI", system-ui, Roboto, Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: a black accent in light mode reads as neutral rather than branded, so a designer may prefer red; the pink `#fee2e2` could be used for `accent-soft`.
