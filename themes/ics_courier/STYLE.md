# ICS Courier: style brief

Looked at https://www.icscourier.ca/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/ics_courier.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Corporate Canadian courier on the same TFI web platform as Canpar: a navy notice bar on top, a white header with the italic navy "ICS Courier" wordmark with a red swoosh on the left, white nav laid over a photo that is cut by a big curved edge, a large navy headline in the white left column, then a pale blue-grey tracking strip and an icon toolbar. Clean, trustworthy, navy with small red touches.

## 2. Colour roles

- Brand/primary: ICS navy `#004b8e` (`--primary`; logo, notice bar, headlines, outlined Track button, chat bubble); ~6% of the first screen plus the big headline.
- Secondary: red `#d93835` (`--secondary`; logo swoosh, round arrow buttons, a red rule under the notice bar, icon details).
- Backgrounds: white `#ffffff`; section/strip `#f2f5f8` (`--gray-light`, ~28%).
- Text: `#0d1c2b` (`--gray-dark`) for body and nav on white; white on the notice bar and the photo; muted `#636b74` (`--gray`).
- Links: dark text underlined ("Advanced Tracking"); nav white over the photo.
- Borders: inputs 1px `#dcdde0`; cards shadow `rgba(13,28,43,0.1) 0 0 30px`.

## 3. Typography

- Family: Roboto (loaded) for everything. Stack: `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`.
- Hero headline ~50px bold navy; section headings 38px / 30px weight 300 (light); main nav 21px weight 300; utility nav 17px weight 500; body 17px, line-height 1.7 (28.9px); Track label ~30px weight 300.
- Sentence/title case, no caps.

## 4. Shape and spacing

- Buttons and inputs 5px radius; Track is an outlined 2px navy button; round red 30px arrow buttons; slider controls in a white pill; cards have 10px top corners.
- Header 144px (incl. 50px notice bar), no shadow; the hero photo has a large curved left edge; content ~1440px wide with 80px side margins; airy.

## 5. Components

- Notice bar: navy with a white "!" circle, "Service Guarantees · Read More", close button.
- Header: logo left; utility row (Contact, Careers, Parcel Tracking with box icon, My Account Sign Up, Login, FR) and main row (About, Solutions, Tools & Technology, Support, search icon).
- Hero: carousel with white pause/prev/next pill.
- Tracking strip: "Track" label, white 5px input, outlined navy Track button, underlined Advanced Tracking link.
- Toolbar: five navy/red line icons with labels separated by thin dividers; navy round chat button.

## 6. Imagery and icons

Close-up photography of parcels and couriers; thin navy line icons with red detail; red swoosh in the logo.

## 7. Theme mapping

- `accent` = ICS navy `#004b8e` with white labels (8.8:1); dark mode uses a lighter blue `#1d63b0`.
- `bg`/panels white, `text` `#0d1c2b`, muted `#636b74`.
- Second colour: red `#d93835` for the glow and reached route.
- Dark variant: navy-black `#0a1520` with `#13243a` panels.
- Radius 5px; Roboto stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#0d1c2b` (17.2:1) | `#636b74` (5.4:1) | `#004b8e` / `#ffffff` (8.8:1) | `#00386a` (11.8:1) |
| dark | `#0a1520` | `#13243a` | `#f3f5f7` (16.8:1) | `#9fa4aa` (6.2:1) | `#1d63b0` / `#ffffff` (6.1:1) | `#3686de` (4.2:1) |

Changed from the draft: light `bg` `#fef9f9` → `#ffffff`; light `accent` `#e6423d` → `#004b8e`; light `text` `#221111` → `#0d1c2b`; dark `bg` `#1c0e0d` → `#0a1520`; dark `accent` `#e6403b` → `#1d63b0`; dark `text` `#f6f3f3` → `#f3f5f7`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; `radius` `4px` → `5px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: the theme is nearly identical to Canpar's (same platform); outlined vs filled accent buttons; the dark variant, which the site does not have.
