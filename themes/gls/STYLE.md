# GLS: style brief

Looked at https://gls-group.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/gls.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

GLS group's global landing page (country chooser): bold, flat and graphic. A deep royal-blue `#061ab1` header with the white "GLS." wordmark and its yellow dot; a split hero, left half pale sky-blue `#c8e7f2` (an animated illustration area), right half white with a country select; a blue footer band with a white line-and-arrow route graphic punctuated by yellow and cyan dots and white footer links. Pills everywhere. A cookie dialog is open in the screenshot (blue pill buttons, yellow toggles).

## 2. Colour roles

- Brand/primary: GLS blue `#061ab1` (header, footer, ~33% of the screen; cookie buttons, links).
- Secondary: GLS yellow `#ffd100` (logo dot, primary "Go to website" pill, toggles, route dots).
- Pastels from the design tokens: sky `#c8e7f2` (~34%), mint `#c0e2ad`, pink `#f3c8d4`, cream `#fff8d8`, light grey `#f3f3f3`.
- Backgrounds: white, sky blue half, blue bands.
- Text: black `#000000` on white; `#303030` inputs; white on blue; greys `#b7b7b7`/`#cccccc`.

## 3. Typography

- Family: Newson GLS (custom corporate face). Stack: `NewsonGLS, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Headline ~20px bold, sub-line ~20px regular; body 16px/24px; buttons 14–16px; footer links 14px.
- Sentence case; wordmark in heavy caps with a dot.

## 4. Shape and spacing

- Full pills (400px radius) for buttons; inputs/select 10px corners with a 2px grey border; round icon buttons; thick white route lines with rounded corners.
- Header 86px solid blue; content split 50/50. Very sparse on this landing page.

## 5. Components

- Header: logo only.
- Country chooser: heading, select "Select country", yellow pill "Go to website".
- Footer: route graphic with arrow and dots, social icons (LinkedIn, YouTube) in white circles, links separated by bars.
- Cookie dialog: blue pill buttons, yellow toggle knobs, fingerprint consent icon bottom-left.

## 6. Imagery and icons

Flat illustrations and route-line graphics in the GLS palette; dots as a motif.

## 7. Theme mapping

- Light `accent` = GLS blue `#061ab1` with white labels (about 12:1).
- Dark `accent` = GLS yellow `#ffd100` with black labels (about 14:1), matching the site's yellow pill.
- Second colour: yellow `#ffd100` for the glow and reached route.
- `bg`/panels white, `text` black, muted `#555a6e`.
- Dark variant: blue-black `#060b2e` with `#0f1748` panels.
- Radius 10px from inputs (buttons are pills); Newson GLS stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#000000` (21.0:1) | `#555a6e` (6.8:1) | `#061ab1` / `#ffffff` (11.7:1) | `#05158e` (14.0:1) |
| dark | `#060b2e` | `#0f1748` | `#f3f4f6` (17.4:1) | `#9ea0ae` (6.5:1) | `#ffd100` / `#000000` (14.4:1) | `#ffde47` (12.8:1) |

Changed from the draft: light `bg` `#f8f8fd` → `#ffffff`; light `text` `#111322` → `#000000`; dark `bg` `#0d0f1c` → `#060b2e`; dark `accent` `#0822ea` → `#ffd100`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `NewsonGLS, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; `radius` `20px` → `10px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: only the country-chooser landing page was reachable from gls-group.com; the light accent could equally be the yellow pill with black text; the sky `#c8e7f2` could tint the page or panels.
