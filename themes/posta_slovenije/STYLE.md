# Pošta Slovenije: style brief

Looked at https://www.posta.si/zasebno in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/posta_slovenije.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Traditional national-post portal (redirects to /zasebno): a broad post-yellow header with the black post-horn 'Pošta Slovenije' logo and an underlined search field, a black bar with uppercase section links (Zasebno active in yellow), a white uppercase sub-nav, then a wide photo slider with a 'Bližnjice do orodij' quick-links box (yellow title bar, white rows with black icons) and a large headline on white text strips. Below, a yellow 'Zaposli se pri nas!' band with a black button, and three columns (Pošlji, Prejmi, Aktualno). The cookie dialog (white card, two yellow buttons) sits in the middle and dims the page, so the yellow looks olive in the screenshot; the live colour is a clear `#ffd541`.

## 2. Colour roles

- Brand: post yellow `#ffd541` (header band, quick-links title, job band, cookie buttons, slider arrows and dots; ~25% of the first screen), a lighter `#ffda56` in places.
- Black `#000000`: the second nav bar, the logo, all headings and body text, the job band's button (black with white uppercase text and an underline); yellow `#ffd541` for the active nav item and phone number on black.
- Greys: `#eeeeee` panels/buttons, `#555555` and `#626262` secondary text, `#ababab` input borders.
- Backgrounds: white `#ffffff` page and quick-link rows.

## 3. Typography

- Family: Helvetica Neue / Helvetica / Arial (system faces; only FontAwesome loads as a webfont).
- h2 30px / 33px weight 500; h3 24px / 26.4px weight 500–700; body 14px / 20px; nav and buttons uppercase bold 13–14px; the slider headline is large regular type on white strips.
- Uppercase for nav and buttons, sentence case elsewhere.

## 4. Shape and spacing

- Small radii: buttons and the yellow job band ~4px; round icon buttons (50%) for slider arrows and play/stop; inputs square with a 1px grey border or an underline only.
- Header 100px yellow + 47px black bar + 47px sub-nav; content 1200px wide (slider 1400px).
- Medium-high density, classic portal layout.

## 5. Components

- Header: logo, underlined search with a magnifier.
- Black section bar: Zasebno / Poslovno / O nas, phone 080 14 00 in yellow, Kontakt in pomoč, language.
- Sub-nav: Domov (yellow underline when active), Poštne storitve, Denarne storitve, E-storitve, Trgovina, Znamke in filatelija, MojaPošta.
- Quick-links box over the slider: tracking, locations, PS Pošlji paket, import/export.
- Yellow content band with a black CTA; chat bubble 'Vam lahko pomagam?' in yellow.

## 6. Imagery and icons

Lifestyle photography in the slider with a round stamp-like 'Akcijska ponudba' badge; solid black glyph icons; black post-horn logo.

## 7. Theme mapping

- `accent` = post yellow `#ffd541` with black labels (about 15:1), as on the cookie and quick-link buttons.
- Second colour: dark grey `#333333` (the site's black bar, softened so the reached route still shows on the dark map).
- `bg`/panels white, `text` black, muted `#555555`.
- Dark variant: neutral `#121212` with `#1e1e1e` panels, same yellow with black labels.
- Light `accent-hover` and `focus` become a dark olive, since yellow cannot be read as text on white.
- Radius 4px; Helvetica Neue stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#555555` (7.5:1) | `#ffd541` / `#000000` (14.8:1) | `#906e00` (4.8:1) | `#b38a00` (3.2:1) |
| dark | `#121212` | `#1e1e1e` | `#f5f5f5` (15.6:1) | `#a3a3a3` (6.8:1) | `#ffd541` / `#000000` (14.8:1) | `#ffdc60` (12.7:1) | `#ffe588` (13.6:1) |

Changed from the draft: light `bg` `#fffdf7` → `#ffffff`; light `accent` `#ffcc00` → `#ffd541`; light `text` `#221f11` → `#000000`; dark `bg` `#1c190d` → `#121212`; dark `accent` `#ffcc00` → `#ffd541`; dark `text` `#f6f6f3` → `#f5f5f5`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Helvetica Neue", Helvetica, Arial, sans-serif`; `radius` `0px` → `4px`.
Contrast adjustments: light accent-hover #ffcf27 -> #906e00 (4.5:1 as text on page and panel); light focus #b88e00 -> #b38a00.

Still to judge by eye: yellow buttons with black labels are right, but links and focus in the light variant are a dark olive, not yellow; the black nav bar is the second strongest cue and has no token; the dark variant, which the site does not have.
