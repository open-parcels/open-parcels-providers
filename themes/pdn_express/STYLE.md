# PDN Express: style brief

Looked at https://pdn.express/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/pdn_express.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Clean, modern Dutch e-commerce courier built on a tidy design-token system: a navy address strip, a white translucent sticky header with a navy rounded "PDN express" badge logo, compact semibold nav with a soft-grey active pill, and a bright blue "Request a quote" button; below, a full-width misty photo hero of a courier unloading a navy van on a Dutch street (the hero headline had not faded in when captured). Calm navy + one electric blue, Tailwind-style spacing.

## 2. Colour roles

- Brand: navy `#0b2545` (`--brand-navy`; logo badge, text, headings), deep navy `#071a33` (top strip), footer `#04111f`.
- Accent: electric blue `#0b63f6` (`--brand-blue`; primary buttons, email link), hover `#0a55d4`, pressed `#0847b3`, soft `#e7f0ff`.
- Backgrounds: white page; `--bg-muted` `#f5f7fa`, `--bg-subtle` `#f7f9fc`; active nav pill `#edf2f9`.
- Text: `--text` `#0b2545`; `--text-muted` `#4a5e78`; `--text-soft` `#64748b`; footer text `#a9bcd4`.
- Status tokens: success `#067a4e`, warning `#b45309`, error `#c2401b` (each with a pale background).
- Borders: `--border` `#e2e8f0`, `--border-strong` `#c9d4e2`; focus ring `#0b63f659`.

## 3. Typography

- Family: Manrope (headings, UI, body); IBM Plex Mono for small technical text (email, tracking numbers). Stack: `Manrope, "Segoe UI", system-ui, Arial, sans-serif`.
- h1 54px weight 800, line-height 62px; h2 36px weight 800; card h3 19px weight 700; nav 14px weight 600; buttons 14–15px weight 700; body 16px/24px.
- Sentence case; small caps-spaced sub-label "THE NETHERLANDS" under the company name.

## 4. Shape and spacing

- Buttons and nav pills 6px; tracking card 12px; service cards 14px with 1px `#e2e8f0` borders; tiny button shadow `rgba(11,37,69,.18) 0 1px 2px`.
- Header 73px, white at 92% opacity with a 1px `#e2e8f0` bottom border; 38px navy top strip; content width 1200px (x 200–1400); balanced density.

## 5. Components

- Top strip: address on the left, monospace email link in blue on the right.
- Header: badge logo + "PDN Express B.V. / THE NETHERLANDS", nav (Services [active pill], Amazon Seller delivery, Pricing, Track a parcel, Support, Contact), outlined EN language select, blue "Request a quote".
- Hero: full-bleed photo with headline, "Request a quote" (outlined) and "Track a parcel" (blue) buttons, a sample tracking card (PDN… number, status).
- Service cards with icon, title and copy.
- Footer: deep navy with blue-grey text.

## 6. Imagery and icons

Soft, desaturated, AI-style photography of Dutch streets and depots (WebP); simple line icons.

## 7. Theme mapping

- `accent` = blue `#0b63f6` with white labels (~4.9:1), from `--brand-blue`.
- `bg`/panels white, `text` `#0b2545`, muted `#4a5e78` (the site's own tokens).
- Second colour: navy `#0b2545` for the glow and reached route.
- Dark variant: footer navy `#04111f` with `#0b1d33` panels.
- Radius 6px (buttons; cards are 12–14px); Manrope stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0b2545` (15.4:1) | `#4a5e78` (6.6:1) | `#0b63f6` / `#ffffff` (5.1:1) | `#0855d5` (6.4:1) |
| dark | `#04111f` | `#0b1d33` | `#f3f4f6` (17.3:1) | `#9da2a9` (6.6:1) | `#0b63f6` / `#ffffff` (5.1:1) | `#508ff9` (5.4:1) |

Changed from the draft: light `bg` `#e6edf6` → `#ffffff`; light `text` `#111722` → `#0b2545`; dark `bg` `#0d131c` → `#04111f`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Manrope, "Segoe UI", system-ui, Arial, sans-serif`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the hero headline was still animating in and is missing from the shot; status colours could adopt the site's own tokens; the dark variant, which the site does not have.
