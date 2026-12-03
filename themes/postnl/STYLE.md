# PostNL: style brief

Looked at https://www.postnl.nl/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/postnl.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Friendly, airy Dutch postal brand after the 2024 rebrand: a white page with a thin pale-yellow notice strip, a light-grey utility bar, the round orange outlined 'postnl' crown logo top left, a large deep-navy headline beside a warm lifestyle photo (a family receiving a Christmas parcel), and a tracking form in a pale grey panel. Orange carries the brand, a vivid blue-violet ('blurple') carries every interactive element. Rounded, modern, calm; the cookie consent modal stays open over the page in the screenshot.

## 2. Colour roles

- Brand: PostNL orange `#e75204` (logo ring and wordmark, modal title, section titles such as 'Volg je pakket'); deeper orange `#d83d00` for the active 'Consument' tab text. Under 2% of the screen but the identity colour.
- Interactive: blue-violet `#4e4ee2` for links, nav items, outlined buttons and focus; the primary button fill is a lighter `#6161ff` with white text (~1% area).
- Headline: deep navy `#001a73` (hero h1).
- Backgrounds: white `#ffffff` (most of the page), light grey `#f1f1f2` (utility bar, footer, ~17%), pale yellow `#fffbea` (service-notice strip, ~17% of first screen), grey `#e7e8eb` (tracking panel, ~8%).
- Text: body `#1f1e2f` (near-black with a violet cast), muted grey `#86889d` for placeholder/icons.
- Borders: header has no border or shadow; inputs white with a 1px grey frame and 4px left corners joined to a search button.

## 3. Typography

- Families: 'ABC ROM' for headings (bold, slightly geometric), 'Hanken Grotesk' for body, nav and buttons, plus a 'Post-sans' webfont; stack `"Hanken Grotesk", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero h1 54px weight 700, line-height 48.6px (0.9, tight); card titles h3 21px weight 700, line-height 22px; nav and buttons 16px, weight 400 (700 for the active tab and the primary button); body 16px/1.6 (25.6px).
- Sentence case throughout, no uppercase.

## 4. Shape and spacing

- Radius 4px on buttons, nav pills and inputs; the active top tab has 4px top corners only; cards in the tracking panel are square-ish with light grey fills.
- No shadows on header or cards; separation by grey fills.
- Header ~146px (notice strip + utility bar + logo row); content ~1100px wide centred (logo at x=248 on a 1600px viewport).
- Medium density, large hero type.

## 5. Components

- Header: yellow service-notice strip with a warning icon and a close ×; grey utility bar with 'Consument / Zakelijk' tabs (active tab white with orange bold text), language 'NL' and a cart icon; logo row with the 88px round logo, main nav (Versturen, Ontvangen, Webshop with submenu chevrons) in blue-violet, and a small search box.
- Hero: navy headline, grey sub-copy, filled blue-violet 'Ontdek…' button, photo on the right.
- Tracking widget: grey panel titled in orange with three fields (Track & trace-code, Land van de ontvanger, Postcode).
- Buttons: filled `#6161ff`/white for primary, white with 1px blue-violet border and blue-violet text for secondary.
- Footer: light grey `#f1f1f2` with `#1f1e2f` text.

## 6. Imagery and icons

Warm, natural lifestyle photography of people receiving parcels; simple line icons in blue-violet or dark; the orange round crown logo as the only brand graphic.

## 7. Theme mapping

- `accent` = PostNL orange `#e75204` (identity colour) with white labels; build may darken it slightly to reach 4.5:1. The site's interactive blue-violet `#4e4ee2` becomes the second colour (glow, reached route).
- `bg`/panels white, `text` `#1f1e2f`, muted `#5c5b6e` (the site's `#86889d` is too light for 4.5:1).
- Dark variant: navy-black `#0c0e22` / `#171a36` from the headline navy `#001a73`, accent a lighter orange `#f26a1f` with a dark label.
- Radius 4px; font Hanken Grotesk stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1f1e2f` (16.3:1) | `#5c5b6e` (6.6:1) | `#ce4804` / `#ffffff` (4.6:1) | `#ab3c03` (6.2:1) |
| dark | `#0c0e22` | `#171a36` | `#f6f5f3` (17.5:1) | `#a2a2a8` (6.7:1) | `#f26a1f` / `#111111` (6.2:1) | `#f69762` (7.7:1) |

Changed from the draft: light `bg` `#fffbf7` → `#ffffff`; light `accent` `#f56900` → `#ce4804`; light `text` `#221811` → `#1f1e2f`; dark `bg` `#1c130d` → `#0c0e22`; dark `accent` `#f56900` → `#f26a1f`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Hanken Grotesk", "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
Contrast adjustments: light accent #e75204 -> #ce4804 so the #ffffff label reaches 4.5:1.

Still to judge by eye: orange vs the site's blue-violet as the button colour (the site fills buttons with `#6161ff`); whether headings should pick up the navy `#001a73`; the dark variant, which the site does not have.
