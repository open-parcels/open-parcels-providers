# Poste Italiane: style brief

Looked at https://www.poste.it/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/poste_italiane.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Clean, modern Italian post and banking portal: a white top bar with audience tabs (Privati active in blue with an underline, Business, Premium, Chi siamo, the TG Poste badge) and Assistenza / Area personale on the right, then the bright Poste yellow header band with a round 'Menu' button, the centred blue 'Posteitaliane' wordmark and a round search button, then a full-width campaign slider (a savings bond ad with a big dark headline and a blue pill 'Scopri di più' button). The cookie banner covers the lower third and dims the page, so the yellow reads olive in the screenshot.

## 2. Colour roles

- Brand blue `#0047bb`: wordmark, active tab, links (underlined), all filled pill buttons with white bold labels (cookie 'Accetto', 'Scopri di più'); the second most used text colour.
- Poste yellow `#eedc00`: the header band (~8% of the screen), round header buttons in a paler `#fff47e`.
- Backgrounds: near-white page `#fdfdfd`, white cards, very light blue `#f2f8ff` sections; slides have their own tints.
- Text: `#1a1c1e` near-black (body and headings), `#222427`; grey `#909194` input border and `#46474a` outlines.

## 3. Typography

- Family: 'Inter' webfont. Stack: `Inter, "Segoe UI", Roboto, Arial, sans-serif`.
- Slide h1 48px / 56px weight 600; subtitle ~24px regular; nav 16px weight 600; buttons 14px weight 700; body 16px / 24px.
- Sentence case, no uppercase.

## 4. Shape and spacing

- Fully rounded pills for buttons (25px) and search input (30px); cards 8px radius with a 1px `#f3f3f3` border; round icon buttons in the header.
- Top bar 44px, yellow header 64px; content 1140px (230–1370px).
- Medium density, big campaign type.

## 5. Components

- Top bar: audience tabs with a blue underline for the active one, TG Poste logo, help and account links.
- Yellow header: Menu (pale-yellow round icon + label), centred wordmark, search.
- Slider with headline, subtitle, blue pill CTA, fine-print, pause button and dash indicators.
- Cards for 'Cerca un ufficio' and services, white with light border.
- Cookie banner: full-width white, blue pill buttons, underlined blue links.

## 6. Imagery and icons

Studio-shot product and campaign imagery (some marked AI-generated), flat tinted backgrounds; Material-style line icons from a sprite.

## 7. Theme mapping

- `accent` = Poste blue `#0047bb` with white labels (about 8:1), as on every button.
- Second colour: Poste yellow `#eedc00` for the glow and reached route.
- `bg` `#fdfdfd`, panels white, `text` `#1a1c1e`, muted `#5c5e62`.
- Dark variant: navy `#0c1220` with `#161e30` panels, same blue with white labels (links and focus lightened for contrast).
- Radius 8px (cards; buttons are pills); Inter stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#fdfdfd` | `#ffffff` | `#1a1c1e` (16.8:1) | `#5c5e62` (6.4:1) | `#0047bb` / `#ffffff` (8.0:1) | `#003997` (10.2:1) | `#003997` (10.2:1) |
| dark | `#0c1220` | `#161e30` | `#f2f8ff` (15.9:1) | `#9fa5af` (6.9:1) | `#0047bb` / `#ffffff` (8.0:1) | `#3582ff` (4.7:1) | `#0363ff` (3.4:1) |

Changed from the draft: light `bg` `#f7f9fd` → `#fdfdfd`; light `text` `#111722` → `#1a1c1e`; dark `bg` `#0d131c` → `#0c1220`; dark `text` `#f3f4f6` → `#f2f8ff`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Inter, "Segoe UI", Roboto, Arial, sans-serif`; `radius` `24px` → `8px`.
Contrast adjustments: dark accent-hover #0053da -> #3582ff (4.5:1 as text on page and panel).

Still to judge by eye: the yellow header band is a strong cue the theme only uses for glow and route; the blue accent is dark on the dark page and its links are lightened; the dark variant, which the site does not have.
