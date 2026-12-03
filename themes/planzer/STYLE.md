# Planzer: style brief

Looked at https://www.planzer.ch/en/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/planzer.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Plain, corporate Swiss family-business site (redirects to /en/): a white header with the red blocky PLANZER wordmark top left and a light grey nav on the right, a full-width image slider (its pictures did not load in the screenshot, leaving a white area with the slide title 'Planzer – Dynamic Micro-Hub w LOXO'), then a very large condensed bold headline 'Welcome to the Planzer family business – your Swiss logistics partner' over light two-column body copy. A vertical stack of seven round red icon buttons is pinned to the left edge, a floating 'Request a quote' pill to the bottom right. The cookie box (white, teal outlined buttons and a red 'Accept All') stays open bottom right. Very white, sober, with red as the only brand colour.

## 2. Colour roles

- Brand: Planzer red `#a71923` (logo fill in the SVG, footer background, the round side icons, the 'Accept All' button `#a61925`); under 3% of the first screen apart from the footer.
- Secondary: petrol teal `#16667a` for the cookie box's outlined buttons (text and 2px border).
- Backgrounds: white `#ffffff` almost everywhere; the header has no fill but a soft shadow `rgba(0,0,0,0.2) 0 0 15px`; footer red `#a71923` with white text.
- Text: headings `#333333`, body `#666666` (computed body colour), nav `#000000`, small grey `#706f6f`.
- Borders: few; separation by the header shadow and white space.

## 3. Typography

- Families: 'Open Sans' (light 300 for body and header, 400 for nav) and 'Open Sans Condensed' (bold headings and the quote button). Stack used: `"Open Sans", "Segoe UI", Arial, sans-serif`.
- Section h2 44px weight 700, line-height 52.8px, condensed; slide titles 18px weight 700 / 30.6px; nav 14px weight 400; body 16px / 30px (very airy), weight 300; footer links 15px weight 600.
- Sentence case, no uppercase apart from the logo.

## 4. Shape and spacing

- Small radii: buttons 2px (cookie box) to 4px ('Request a quote'); icons are full circles; slider arrows square grey tabs.
- Header ~60px with a soft drop shadow; content column from x=200 to x=1400 on a 1600px viewport (1200px wide).
- Low density, lots of white space and generous line-height.

## 5. Components

- Header: wordmark left, nav (Transport, Warehouse logistics, Total solutions, Jobs, About us, Contact, EN) and a search icon right.
- Left quick-links rail: seven red circle icons (phone, mail, tracking key, location, jobs, documents, shop) on white with thin separators.
- Slider: full-width photo with a bold black title and grey arrow tabs.
- Buttons: red filled with white text, or white with 2px teal border and teal text; 'Request a quote' is a white pill with a red icon and condensed bold text.
- Footer: solid red with white links.

## 6. Imagery and icons

Photography of trucks, depots and people in the slider (not loaded in the shot); simple white glyphs in red circles; the blocky stencil-like red wordmark.

## 7. Theme mapping

- `accent` = Planzer red `#a71923` with white labels (about 7.6:1), as on the site's filled buttons and footer.
- Second colour: the cookie box's petrol teal `#16667a` for the glow and the reached map route.
- `bg`/panels white, `text` `#333333`, muted `#666666` from the computed styles.
- Dark variant: near-black with a faint red cast `#151213`, panels `#221c1d`, same red with white labels.
- Radius 4px; Open Sans stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#333333` (12.6:1) | `#666666` (5.7:1) | `#a71923` / `#ffffff` (7.5:1) | `#88141c` (9.7:1) | `#88141c` (9.7:1) |
| dark | `#151213` | `#221c1d` | `#f6f3f4` (15.5:1) | `#a5a2a3` (6.8:1) | `#a71923` / `#ffffff` (7.5:1) | `#e64e5a` (4.6:1) | `#df2935` (3.7:1) |

Changed from the draft: light `bg` `#fef7f8` → `#ffffff`; light `accent` `#d6001c` → `#a71923`; light `text` `#221113` → `#333333`; dark `bg` `#1c0d0f` → `#151213`; dark `accent` `#d6001c` → `#a71923`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Open Sans", "Segoe UI", Arial, sans-serif`.
Contrast adjustments: dark accent-hover #c21d29 -> #e64e5a (4.5:1 as text on page and panel).

Still to judge by eye: the dark red accent is quiet on a dark page (a lighter red could read better there); the slider pictures did not load, so the photographic mood is not in the shot; the dark variant, which the site does not have.
