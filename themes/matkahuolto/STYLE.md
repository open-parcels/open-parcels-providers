# Matkahuolto: style brief

Looked at https://www.matkahuolto.fi/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/matkahuolto.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Confident, very navy Finnish travel-and-parcels brand: a white two-row header with the round navy ring logo, a wide pale-grey search field and plain navy nav, then a full-width deep-navy hero with a huge white Poppins headline and a photo, followed by a pale blue-grey news/cookie strip with pill buttons. Navy dominates (~80% of the first screen); pink and bright blue appear only as small accents.

## 2. Colour roles

- Brand/primary: Matkahuolto navy `#001e60` (logo, hero band ~79%, all text, filled pill buttons, footer, chat button).
- Secondary accents: pink `#f04e7d` (with pale pink `#f9b8cb` panels, ~9% in a promo below), bright blue `#307fe2` (links, highlights; lighter `#5999e8`).
- Backgrounds: white header; strip `#e5e8ef`; search field `#f5f6f7`.
- Text: navy `#001e60` for headings, nav and body; near-black `#1b1f22` in some copy; muted slate `#58728c`; white on navy.
- Links: navy with arrow (→); active nav item underlined in navy.
- Borders: 2px navy outlines on secondary pill buttons.

## 3. Typography

- Families: Poppins (headings, nav, UI) and IBM Plex (secondary copy). Stack: `Poppins, "Segoe UI", system-ui, Arial, sans-serif`.
- Hero h1 48px weight 700, line-height 54px, tight letter-spacing; nav 16px regular; buttons 15px weight 500; body 16px/24px.
- Sentence case; no caps.

## 4. Shape and spacing

- Fully rounded pill buttons (32px radius) filled navy or outlined 2px navy; search field almost square (2px); hero photo square-cornered.
- Header 148px (two rows), white, no shadow; hero content ~1250px wide (x 176–1424); generous.

## 5. Components

- Header row 1: ring logo, Henkilöille/Yrityksille/Palvelupisteet (active underlined), long grey search field with icon, FI/SV/EN, account icon + Kirjaudu.
- Header row 2: Matkustajat, Paketit, Usein kysyttyä, Asiakaspalvelu, Ajankohtaista, Joulu.
- Hero: navy band with a carousel progress bar at the bottom edge.
- News strip: date, headline, "Kaikki uutiset →".
- Cookie banner inline in the strip with navy filled and outlined pill buttons; navy round chat button bottom right.

## 6. Imagery and icons

Natural, wintery lifestyle photography; minimal line icons in navy; the round ring logo.

## 7. Theme mapping

- `accent` = navy `#001e60` with white labels (~16:1), as on the site's filled pills; dark mode uses the bright blue `#307fe2`.
- `bg`/panels white, `text` navy `#001e60`, muted `#58728c`.
- Second colour: pink `#f04e7d` for the glow and reached route.
- Dark variant: navy-black `#000c26` with `#0c1c40` panels.
- Radius 32px (pill buttons); Poppins stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#001e60` (15.5:1) | `#58728c` (5.0:1) | `#001e60` / `#ffffff` (15.5:1) | `#00133c` (18.1:1) |
| dark | `#000c26` | `#0c1c40` | `#f3f4f6` (17.7:1) | `#9ca0ab` (6.4:1) | `#2073de` / `#ffffff` (4.6:1) | `#5e9ae8` (5.8:1) |

Changed from the draft: light `bg` `#f7f8fa` → `#ffffff`; light `text` `#111622` → `#001e60`; dark `bg` `#0d121c` → `#000c26`; dark `accent` `#003dc3` → `#2073de`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `Poppins, "Segoe UI", system-ui, Arial, sans-serif`; `radius` `4px` → `32px`.
Contrast adjustments: dark accent #307fe2 -> #2073de so the #ffffff label reaches 4.5:1.

Still to judge by eye: 32px radius suits buttons but may be too round for panels and cards; text and accent are the same navy in light mode; the dark variant, which the site does not have.
