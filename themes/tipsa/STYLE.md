# TIPSA: style brief

Looked at https://www.tip-sa.com/es in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/tipsa.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Spanish express parcel network (redirects to /es): a navy top bar `#001e62` with small white icons (home, language, eco, search) and 'SOY CLIENTE | SOY AGENCIA | CONTACTO'; a white header with the navy TIPSA wordmark framed by orange corner brackets and uppercase navy nav (Servicios, Envíos, Recursos, Sobre TIPSA, Actualidad); then a full-width photo slider (a courier in a navy cap carrying a TIPSA box in a sunny street, a white TIPSA van behind) whose slides carry big orange or white Eurosoft headlines ('Seguridad, trazabilidad…', 'Así de fácil.'). The light grey cookie panel (green 'Aceptar', grey 'Configurar') covers the lower third.

## 2. Colour roles

- TIPSA navy `#001e62`: top bar, logo wordmark, nav text.
- TIPSA orange `#fe5000` (logo brackets `#ff4f00`): slide headlines, links, active slider dot, icons (~190 characters of orange text).
- Greys: cookie panel `#f2f2f2`, `#eaeaea` button; text `#111111` / `#212529` / `#333333`.
- Cookie accept button green `#008000` (consent tool, not brand).

## 3. Typography

- Families: 'univia-pro' for UI and body, 'Eurosoft' for display headlines. Stack: `univia-pro, "Segoe UI", Arial, sans-serif`.
- Slide h2 55px / 77px weight 700 (Eurosoft); nav 16–18px uppercase regular; top bar 12px uppercase; body 16px / 24px.
- Uppercase nav, sentence case headlines.

## 4. Shape and spacing

- Small radii: buttons 2–3px, slider dots round (30px).
- Top bar 37px, header 80px; full-bleed slider; content wide (15–1555px).
- Medium density.

## 5. Components

- Navy utility bar with icons and audience links.
- Header: bracketed logo, uppercase nav.
- Photo slider with big headlines and numbered round dots.
- Cookie panel with a green accept and grey configure button.

## 6. Imagery and icons

Bright street photography of couriers and vans in navy-and-orange branding; the bracket device from the logo repeats on the box corners.

## 7. Theme mapping

- `accent` = TIPSA orange `#fe5000`; light variant darkened just enough for white labels to reach 4.5:1 (white on `#fe5000` is 3.2:1).
- Second colour: TIPSA navy `#001e62` for the glow and reached route.
- `bg`/panels white, `text` `#111111`, muted `#555b61`.
- Dark variant: navy-black `#060d22` with `#101a36` panels from the navy, the full orange with a near-black label.
- Radius 3px; univia-pro stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#111111` (18.9:1) | `#555b61` (6.9:1) | `#d64000` / `#ffffff` (4.6:1) | `#b23500` (6.2:1) | `#b23500` (6.2:1) |
| dark | `#060d22` | `#101a36` | `#f2f2f2` (15.7:1) | `#9da0a7` (6.7:1) | `#fe5000` / `#111111` (5.7:1) | `#ff6c28` (6.2:1) | `#ff8146` (7.1:1) |

Changed from the draft: light `bg` `#fefaf8` → `#ffffff`; light `accent` `#e2501d` → `#d64000`; light `text` `#221511` → `#111111`; dark `bg` `#1c110d` → `#060d22`; dark `accent` `#e2501d` → `#fe5000`; dark `text` `#f6f4f3` → `#f2f2f2`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `univia-pro, "Segoe UI", Arial, sans-serif`; `radius` `0px` → `3px`.
Contrast adjustments: light accent #fe5000 -> #d64000 so the #ffffff label reaches 4.5:1.

Still to judge by eye: navy is as strong as orange on the site and could be the button colour instead; the darkened light orange; the dark variant, which the site does not have.
