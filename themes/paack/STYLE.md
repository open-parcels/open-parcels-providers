# Paack: style brief

Looked at https://www.paack.co/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/paack.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Corporate B2B last-mile carrier with a dark-navy look: a full-bleed deep navy hero (about 80% of the first screen) with a huge white condensed headline, white uppercase utility link (TRACK YOUR ORDER), navy uppercase nav on the light sections, and sky-blue rectangular CTAs with navy labels; service tiles in white text on navy. In the screenshot the Cookiebot consent modal (green buttons, Cookiebot's own colours) covers the page and its dark scrim hides everything behind it, so the values below come from the page's computed styles.

## 2. Colour roles

- Brand/primary: Paack navy `#0a253c` (hero ~81% of the first screen, nav text, footer, button labels); very dark navy `#00263e` in places.
- Accent: sky blue `#46a2db` (GET STARTED / ENQUIRE NOW / MORE INFORMATION buttons; hover `#3498db`).
- Backgrounds: body `#f4f5f6`; white sections and cards; navy hero and footer.
- Text: `#141414` on light; white on navy; muted grey-blue `#949fab` (small labels) → theme muted `#5d6670` for contrast.
- Not brand: green `#188600` belongs to the Cookiebot dialog.

## 3. Typography

- Families: Fira Sans (body, nav, buttons) and Fira Sans Condensed (display headings). Stack: `"Fira Sans", "Segoe UI", Roboto, Arial, sans-serif`.
- Hero h1 72px Fira Sans Condensed weight 600, line-height 83px; tile h3 24px weight 500; nav 14px weight 500–600 UPPERCASE; buttons 12px weight 600 UPPERCASE; body 16px/24px.
- Uppercase for nav and buttons.

## 4. Shape and spacing

- Buttons 4px radius (rectangular); cards 8px with a large soft shadow; tiles square.
- Header 80px transparent over the navy hero; content from x=160 (~1280px wide); medium density.

## 5. Components

- Header: logo at left, uppercase nav (Business, Technology, …) and a white "TRACK YOUR ORDER" link.
- Hero: navy, giant condensed white headline, sky-blue CTA with navy label.
- Service tiles: Parcel Shipping, eCommerce Shipping, Cold Shipping in white on navy, each with a MORE INFORMATION button.
- Footer: navy `#0a253c` with white text.

## 6. Imagery and icons

Logistics photography and simple icons; not visible behind the consent scrim.

## 7. Theme mapping

- `accent` = sky blue `#46a2db` with navy `#0a253c` labels (~6:1), as on the site's CTAs.
- `bg` `#f4f5f6` with white panels; `text` `#141414`, muted `#5d6670`.
- Second colour: navy `#0a253c` for the glow and reached route.
- Dark variant: navy `#061624` with `#0f2638` panels (the site itself is mostly navy).
- Radius 4px; Fira Sans stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f4f5f6` | `#ffffff` | `#141414` (16.9:1) | `#5d6670` (5.3:1) | `#46a2db` / `#0a253c` (5.5:1) | `#2d95d6` (3.0:1) |
| dark | `#061624` | `#0f2638` | `#f3f5f6` (16.7:1) | `#9ea5aa` (6.2:1) | `#46a2db` / `#0a253c` (5.5:1) | `#82c0e7` (7.9:1) |

Changed from the draft: light `bg` `#f7fcfe` → `#f4f5f6`; light `accent` `#00a3e0` → `#46a2db`; light `text` `#111e22` → `#141414`; dark `bg` `#0d181c` → `#061624`; dark `accent` `#00a3e0` → `#46a2db`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"Fira Sans", "Segoe UI", Roboto, Arial, sans-serif`; `radius` `8px` → `4px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the screenshot shows only the consent modal; confirm the navy/sky-blue balance against the real page; the dark variant probably feels closer to the site than the light one.
