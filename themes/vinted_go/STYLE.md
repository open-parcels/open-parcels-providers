# Vinted Go: style brief

Looked at https://vintedgo.com/fr?country=fr&region=europe in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/vinted_go.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Vinted's parcel-locker and relay network (redirects to the French page): a deep teal header `#004654` with the white 'Vinted Go' wordmark (script 'Vinted', sans 'Go'), white nav (Accueil active with an underline, Relais, Suivi, Partenariats, Services, Obtenir de l'aide) and country/language dropdowns; a full-width photo hero of a woman with a phone and a yellow envelope in front of teal parcel lockers, with a white rounded 'Suivre un colis' card (input with grey border, dark-teal pill 'Rechercher'). Further down a big teal display headline and yellow '+ 30 000' figures. The cookie bar (white, dark-teal buttons, underlined link) covers the bottom.

## 2. Colour roles

- Vinted Go teal `#004654`: header (~8%), footer, pill buttons and cookie buttons with white labels, display headings.
- Locker teal in the photo (a lighter cyan-teal, image only).
- Yellow `#fbdf19`: big statistic figures.
- Text: dark teal `#112e33` card titles, grey `#757575` (most body text) and `#5a6566`, input border `#b6bebf`.
- Backgrounds: light grey `#f2f3f2` page, white cards.

## 3. Typography

- Families: 'V-Inter' (Vinted's Inter cut) for UI, 'vcHoneyFont' for display headings and figures. Stack: `"V-Inter", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`.
- Display h2 74px / 74px weight 600; statistics 40px yellow; card title 24px weight 580; nav 16px weight 500–600; body 16px / 24px.
- Sentence case.

## 4. Shape and spacing

- Rounded: tracking card ~16px, pill buttons (fully round), input 4px; cookie buttons 2px.
- Header 70px; content 1280px (160–1440px); full-bleed hero.
- Low density.

## 5. Components

- Teal header with wordmark, nav with an active underline, country and language dropdowns.
- Hero photo with a white tracking card and a teal pill button.
- Statistic blocks with yellow figures; 'Retrouvez-nous dans…' map section.
- Cookie bar with link and two teal buttons and a close ×.

## 6. Imagery and icons

Lifestyle photography in front of teal lockers; yellow mailers; the white script wordmark.

## 7. Theme mapping

- `accent` = Vinted Go teal `#004654` with white labels (about 10.6:1), as on the Rechercher pill.
- Second colour: statistic yellow `#fbdf19` for the glow and reached route.
- `bg` `#f2f3f2`, panels white, `text` `#112e33`, muted `#5a6566`.
- Dark variant: teal-black `#071a1e` with `#0f282d` panels; accent lightened to `#2a8a9c` so it shows on the dark page.
- Radius 16px; V-Inter stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f2f3f2` | `#ffffff` | `#112e33` (12.9:1) | `#5a6566` (5.4:1) | `#004654` / `#ffffff` (10.5:1) | `#002830` (14.0:1) | `#002830` (14.0:1) |
| dark | `#071a1e` | `#0f282d` | `#f2f3f2` (14.3:1) | `#9da5a6` (6.4:1) | `#277e90` / `#ffffff` (4.7:1) | `#3096b0` (4.6:1) | `#36afc8` (6.2:1) |

Changed from the draft: light `bg` `#f8fafa` → `#f2f3f2`; light `accent` `#0f5867` → `#004654`; light `text` `#111f22` → `#112e33`; dark `bg` `#0d191c` → `#071a1e`; dark `accent` `#0f5867` → `#277e90`; dark `text` `#f3f6f6` → `#f2f3f2`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `"V-Inter", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`; `radius` `20px` → `16px`.
Contrast adjustments: dark accent #2a8a9c -> #277e90 so the #ffffff label reaches 4.5:1; dark accent-hover #287e90 -> #3096b0 (4.5:1 as text on page and panel).

Still to judge by eye: the dark variant's lighter teal accent is derived, not from the site; the site's body grey `#757575` is lighter than the theme's muted (it fails 4.5:1 on the grey page); the dark variant, which the site does not have.
