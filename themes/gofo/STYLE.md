# GOFO: style brief

Looked at https://www.gofo.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/gofo.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

US e-commerce last-mile carrier GOFO (redirects to /us/): bold, warm and modern. An orange `#f76d32` announcement bar with a white NEW pill, a white header with the italic orange GOFO wordmark, black nav with chevrons, and two pills (orange TRACK, black Login); a warm cream `#f8f5f0` hero with a huge black/orange two-line headline "Drive Efficiency, Deliver Trust.", a paragraph, and a white pill tracking field with an inner orange TRACK pill; a photo of parcels in a slanted, rounded parallelogram on the right. A black cookie panel with orange and white pills is open at the bottom.

## 2. Colour roles

- Brand/primary: GOFO orange `#fc4c02` (logo, TRACK pills, headline second line, links; ~2%), lighter orange `#f76d32` for the announcement bar (~5%).
- Secondary: black `#000000` (headline, nav, Login pill, cookie panel).
- Backgrounds: cream `#f8f5f0` (~68% of the measured area), white header and inputs.
- Text: black; dimmed `#5f5f5f`; `#161b26` small text; white on orange/black.
- Borders: `#ecdcd3` accent border token; tracking pill has a 1px light border.

## 3. Typography

- Family: Poppins. Stack: `Poppins, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero headline ~72px bold, line-height ~1.15; body 20px/28px; nav 16px weight 500; buttons 16px weight 500 (TRACK in caps, cookie buttons caps with wide letter spacing); h3 24px/32px.
- Title Case nav.

## 4. Shape and spacing

- Full pills (100px) for buttons and the tracking field; nav items 8px rounded hover; the hero photo is a slanted parallelogram with ~80px rounded corners.
- Announcement 48px + header 80px; content width ~1360px (118–1482px). Airy.

## 5. Components

- Announcement bar: NEW badge, message, "Learn More" external link.
- Header: wordmark, Support, Ship with Us ▾, Drive with Us ▾, About Us ▾, Resources ▾, US flag ▾, orange TRACK pill, black Login pill.
- Hero tracking: white pill "Enter your Tracking Number" with an embedded orange TRACK pill.
- Cookie panel: black, orange heading, orange filled and white outlined-orange pills.

## 6. Imagery and icons

Lifestyle parcel photography in slanted frames; arrow/box iconography; the speed-italic wordmark.

## 7. Theme mapping

- `accent` = GOFO orange. White on `#fc4c02` is about 3.6:1, so light mode keeps the site's white labels and darkens the orange slightly; dark mode keeps the true orange with a black label.
- Second colour: black for the glow and reached route.
- `bg` cream `#f8f5f0` with white panels, `text` black, muted `#5f5f5f`.
- Dark variant: warm near-black `#0f0d0b` with `#1d1a17` panels.
- Radius 12px (the site uses pills); Poppins stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f8f5f0` | `#ffffff` | `#000000` (19.3:1) | `#5f5f5f` (5.9:1) | `#d43f02` / `#ffffff` (4.7:1) | `#b13402` (5.7:1) |
| dark | `#0f0d0b` | `#1d1a17` | `#f6f4f3` (17.7:1) | `#a3a19f` (6.7:1) | `#fc4c02` / `#000000` (6.2:1) | `#fe7e48` (6.8:1) |

Changed from the draft: light `bg` `#f8f0e9` → `#f8f5f0`; light `accent` `#fc4c02` → `#d43f02`; light `text` `#221611` → `#000000`; dark `bg` `#1c110d` → `#0f0d0b`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `Poppins, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `8px` → `12px`.
Contrast adjustments: light accent #fc4c02 -> #d43f02 so the #ffffff label reaches 4.5:1.

Still to judge by eye: the slightly darker light-mode orange; pills vs 12px corners.
