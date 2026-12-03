# Early Bird: style brief

Looked at https://earlybird.se/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/early_bird.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Calm, premium Swedish morning-delivery brand: a slim white header with a black line-drawn bird logo, a full-bleed dawn-sky photo hero (soft pink/peach sky over dark fields) with a huge black headline, and below it soft peach `#faefe8` sections with very large, tight black headings. Warm, editorial and quiet; one terracotta orange as the only accent, black for everything else.

## 2. Colour roles

- Brand/primary: terracotta orange `#dd7f4a` (pill buttons "För företag", "Kom igång med Early Bird", the tracking "Spåra paket" button, the hero badge dot, Cookiebot active tab); about 2% of the first screen.
- Secondary: black `#000000` / `#141414` (logo, headings, nav, chat bubble, language pill, footer background).
- Backgrounds: header white `#ffffff`; page `#fffafa`; hero-adjacent and section backgrounds warm peach `#faefe8` (largest area below the hero); one sage section `#eff2eb`; footer black.
- Surfaces: white cards with 24px radius; hero badge white pill.
- Text: headings `#000000`, body `#141414`; muted grey for small copy; white on the black footer.
- Links: black, no colour; orange used for the cookie policy link.
- Borders: header bottom 1px `rgba(0,0,0,0.1)`; cards 1px light border; the tracking card has a thin orange outline.

## 3. Typography

- Family: Figtree (webfont, with a size-adjusted fallback) everywhere; stack `Figtree, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- h1 60px weight 800, line-height ~1.03 (61.8px); section h2 60px/60px weight 800 centred; card h2/h3 24px weight 800; nav 18px weight 600; buttons 18–20px weight 600; body 16px/24px, hero lead ~20px.
- Sentence case throughout; small uppercase labels on service cards ("MORGONLEVERANS").

## 4. Shape and spacing

- Buttons are full pills (radius 9999px), ~10px 20px padding; nav links 6px hover radius; cards 16–24px radius; the tracking input is a pill joined to its button (left half rounded).
- Header 65px, white, 1px bottom border, no shadow; content ~1100px wide (248px margins at 1600px).
- Airy: large headings, generous section padding.

## 5. Components

- Header: bird logo left; nav (Spåra paket, Kundservice ▾, Tjänster ▾, Bli kund ▾, Om Early Bird ▾, Nyhetsrum) in black 18px semibold; orange pill "För företag"; SV/EN language toggle as a pill with a black circle for the active language.
- Hero: photo with a white pill badge (orange dot + "Morgonleverans för e-handel"), giant black headline, lead text, orange pill CTA; a white rounded tracking card on the right with a pill input and orange "Spåra paket" button.
- Service cards white, 16px radius, inset bottom-line shadow.
- Round black chat button bottom right; black footer with white text.

## 6. Imagery and icons

Soft, desaturated dawn landscape photography; a simple outline bird as the logo mark; thin black line icons; decorative large thin circle outlines in the peach sections.

## 7. Theme mapping

- `accent` = terracotta `#dd7f4a`. White on it is only 2.9:1, so the theme uses near-black labels (`#141414` light, `#111111` dark) instead of darkening the orange.
- `bg` `#fffafa`, panels white, `text` `#141414`, muted warm grey.
- Second colour: black for the glow and reached route.
- Dark variant: warm near-black `#161210` with `#231d19` panels, echoing the peach warmth.
- Radius 16px (cards and inputs; the site's pills would be too round for panels).

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#fffafa` | `#ffffff` | `#141414` (17.8:1) | `#5e5a57` (6.6:1) | `#dd7f4a` / `#141414` (6.3:1) | `#d97035` (3.2:1) |
| dark | `#161210` | `#231d19` | `#f6f4f3` (17.0:1) | `#a5a3a1` (6.6:1) | `#dd7f4a` / `#111111` (6.5:1) | `#e8aa86` (8.3:1) |

Changed from the draft: light `bg` `#fbf0ea` → `#fffafa`; light `accent` `#ef7d3a` → `#dd7f4a`; light `text` `#221711` → `#141414`; dark `bg` `#1c130d` → `#161210`; dark `accent` `#ef7d3a` → `#dd7f4a`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Figtree, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `20px` → `16px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: dark labels on orange (the site uses white); whether `bg` should be the peach `#faefe8` instead of near-white; the dark variant, which the site does not have.
