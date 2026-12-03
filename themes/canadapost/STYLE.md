# Canada Post: style brief

Looked at https://www.canadapost-postescanada.ca/cpc/en/home.page in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/canadapost.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

A bilingual language-choice splash (blurred page, red postmark, white "Welcome to Canada Post / Bienvenue à Postes Canada", two white pill buttons) covers the homepage on first visit and stays in the shot (no clicking). Behind it: a blue top strip, white header with segment tabs, a large red hero panel beside a photo of the app, and grey/blue tool blocks. National, trustworthy, red-white-blue.

## 2. Colour roles

- Brand/primary: Canada Post red `#e4002b` (hero panel, active segment tab, postmark; very large block, ~30% behind the splash).
- Secondary: navy `#003087` and blue `#1560bd` (top strip, links, chat button), deep `#001266`.
- Backgrounds: white, grey sections `#f2f2f2`, input fill `#f2f9ff`.
- Text: headings `#2a2a2a`, body `#434343`, white on red.
- Input border `#757575`.

## 3. Typography

- Family: Canadiana (own); substitute `"Segoe UI", Arial, sans-serif`.
- H1 48px weight 600 (line 56px); H2 28–32px weight 600; body 16px/24px; segment tabs 14px, active bold.
- Sentence case.

## 4. Shape and spacing

- Tabs, inputs and buttons 4px; splash buttons are white pills.
- Flat header; content width ~1200px; medium density.

## 5. Components

- Splash: blurred backdrop, centred postmark and two white pill buttons (English, Français), Canada wordmark.
- Header: segment tabs Personal (red filled, white bold) / Small business / Commercial / Shop / Our company.
- Tracking: light-blue filled input with grey border and a blue button.
- Floating navy "Chat" pill.

## 6. Imagery and icons

Product/app photography; simple blue line icons for tools. Big red colour block in the hero.

## 7. Theme mapping

- `accent` = `#e4002b` with white labels (4.9:1).
- `bg`/panels white, `field` light blue `#f2f9ff`, `text` `#2a2a2a`, `text-soft` `#434343`, `focus` blue `#1560bd`.
- Second colour: navy `#003087` for the glow and reached route.
- Dark variant: neutral charcoal (the draft's red-tinted black replaced).
- Radius 4px (draft 16px was far rounder than the site).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#2a2a2a` (14.4:1) | `#747474` (4.7:1) | `#e4002b` / `#ffffff` (4.8:1) | `#1560bd` (6.1:1) |
| dark | `#141414` | `#222222` | `#f6f3f3` (16.7:1) | `#a5a3a3` (6.3:1) | `#e4002b` / `#ffffff` (4.8:1) | `#ff2c54` (4.3:1) |

Changed from the draft: light `bg` `#fef9f8` → `#ffffff`; light `accent` `#d52b1e` → `#e4002b`; light `text` `#221211` → `#2a2a2a`; dark `bg` `#1c0e0d` → `#141414`; dark `accent` `#d52b1e` → `#e4002b`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Canadiana, "Segoe UI", Arial, sans-serif`; `radius` `16px` → `4px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the splash hid most of the page in the screenshot; colours come from the DOM behind it.
