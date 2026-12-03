# GoBolt: style brief

Looked at https://www.gobolt.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/gobolt.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Canadian sustainable 3PL / last-mile company GoBolt: clean, modern SaaS look. A slim deep-green `#041f21` utility bar with small bold white links, a white header with the orange lightning-bolt + dark-teal "GoBolt" logo, dark-teal nav and a warm amber pill "Get a Quote"; a huge centred 84px headline "Logistics, Simplified." in dark teal, a Google reviews badge in a light grey rounded box, a short paragraph and a big amber pill CTA. Lots of white space.

## 2. Colour roles

- Brand/primary: amber `#ffbd5d` (CTA pills, logo bolt in orange/amber gradient).
- Secondary: dark teal-black `#00282b` (headlines, nav text, button labels) and deep green `#041f21` (utility bar, ~6%).
- Teal `#337e8e` for highlighted section headings; grey `#9b9b9b` for de-emphasised headings.
- Backgrounds: white (~59%), light grey `#f4f4f4` badge.
- Text: black `#000000` body, `#333333` default, white on dark green.

## 3. Typography

- Family: Poppins. Stack: `Poppins, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- H1 84px/100px weight 600; H2 48px/60px weight 600; nav ~16px weight 500; utility links 11px weight 600; CTA 15–18px weight 500; body 16–17px.
- Title Case nav, sentence-case body.

## 4. Shape and spacing

- Pill CTAs (30px radius, 3px border same colour); review badge ~10px corners.
- Utility bar 50px, header ~87px, no border; content width ~1300px (150–1450px). Very airy.

## 5. Components

- Utility bar: Track Your Shipment, Customer Support, Deliver With Us, Contact, Login.
- Header: logo, Fulfillment, Last Mile, About Us, Resources, amber Get a Quote pill.
- Hero: Google rating badge, headline, paragraph with bold emphasis, amber pill.
- No tracking widget on the homepage (behind "Track Your Shipment").

## 6. Imagery and icons

Minimal on the first screen; lightning-bolt logo; later sections use photography and icons.

## 7. Theme mapping

- `accent` = amber `#ffbd5d` with dark-teal `#00282b` labels (about 10:1), exactly as on the site.
- Second colour: `#00282b` for the glow and reached route.
- `bg`/panels white, `text` `#00282b`, muted `#566466`.
- Dark variant: the utility bar's deep green `#041f21` with `#0c2e31` panels and the same amber.
- Radius 12px (buttons on the site are pills); Poppins stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#00282b` (15.7:1) | `#566466` (6.2:1) | `#ffbd5d` / `#00282b` (9.5:1) | `#d37e00` (3.1:1) |
| dark | `#041f21` | `#0c2e31` | `#f6f5f3` (15.8:1) | `#9fa8a7` (6.0:1) | `#ffbd5d` / `#00282b` (9.5:1) | `#ffdaa4` (10.9:1) |

Changed from the draft: light `bg` `#fffdfa` → `#ffffff`; light `text` `#221b11` → `#00282b`; dark `bg` `#1c160d` → `#041f21`; `font` `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif` → `Poppins, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `24px` → `12px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the focus ring derived from amber is darkened for contrast; teal `#337e8e` could be used for info/links.
