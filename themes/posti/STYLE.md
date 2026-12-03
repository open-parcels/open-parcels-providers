# Posti: style brief

Looked at https://www.posti.fi/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/posti.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Bright, friendly Finnish post site: a white header with the small orange 'posti' wordmark, a dark pill 'Henkilöille' audience switch, search and service-point links, a 'Kaikki sivustot' pill and FI/SV/EN pills, a second row of bold nav links, then a split hero — big dark headline 'Välitämme jouluiloa' and an orange pill button on white, beside a full-bleed photo (mother and child with a parcel under northern lights) cut by a diagonal orange edge. Below, a large white rounded card 'Seuraa lähetystäsi' with a tracking field and a link list with orange line icons. The cookie dialog (white, rounded, orange primary pill) stays over the middle.

## 2. Colour roles

- Brand: Posti orange `#e87500` (logo, primary pill buttons with white labels, line icons, the diagonal hero edge); `#b85c00` for orange text links ('Lue lisää evästeistä').
- Charcoal: `#2a2b2d` headings, `#47494b` nav/body and the active audience pill, `#393b3c` active language pill.
- Greys: body copy `#696969`, borders `#e5e5e5`.
- Backgrounds: white `#ffffff`; the header has a soft shadow `rgba(27,31,35,0.07) 0 8px 22px`.

## 3. Typography

- Family: 'Posti Font' (postiFont, Posti's own rounded grotesque). Stack: `"Posti Font", "Segoe UI", Arial, sans-serif`.
- h1 48px / 60px weight 700; h2 28–32px / ~1.4 weight 700; nav and buttons 16px weight 700; body 16px / 24px (hero copy ~18px); language pills 13px.
- Sentence case.

## 4. Shape and spacing

- Pills everywhere: buttons 30–100px radius, audience and language pills 44px; cards 16px; the hero photo has a diagonal orange cut.
- Header 122px over two rows; content 1300px (150–1450px), the photo bleeds to the right edge.
- Low-medium density, big headings.

## 5. Components

- Header row 1: logo, audience pills, Haku, Palvelupisteet, 'Kaikki sivustot' outlined pill, FI/SV/EN pill group.
- Header row 2: Lähettäminen, Vastaanottaminen, OmaPosti, Muuttaminen… bold links.
- Hero: headline, body text, orange pill with an arrow.
- Tracking card: white rounded panel with a pill input and orange-iconed link rows with arrows.
- Cookie dialog: white 16px card, outlined and orange pills.

## 6. Imagery and icons

Atmospheric seasonal lifestyle photography; thin orange line icons (mailbox, parcel, storage, house); black arrows.

## 7. Theme mapping

- Brand orange `#e87500` drives the glow, route and dark accent. Light `accent` uses the site's own darker orange `#b85c00` (its link colour), so labels stay white as on the site's buttons (white on `#e87500` is only 2.9:1).
- Second colour: charcoal `#2a2b2d` (headings, dark pills) for the glow and reached route.
- `bg`/panels white, `text` `#2a2b2d`, muted `#5f6163`.
- Dark variant: charcoal `#161718` / `#232527`, the full orange `#e87500` with a near-black label.
- Radius 16px; Posti Font stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#2a2b2d` (14.2:1) | `#5f6163` (6.2:1) | `#b85c00` / `#ffffff` (4.6:1) | `#944a00` (6.5:1) | `#944a00` (6.5:1) |
| dark | `#161718` | `#232527` | `#f6f5f3` (14.6:1) | `#a5a5a4` (6.5:1) | `#e87500` / `#111111` (6.3:1) | `#ff8912` (6.7:1) | `#ff9930` (7.5:1) |

Changed from the draft: light `bg` `#fefbf7` → `#ffffff`; light `accent` `#e87500` → `#b85c00`; light `text` `#221a11` → `#2a2b2d`; dark `bg` `#1c140d` → `#161718`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `"Posti Font", "Segoe UI", Arial, sans-serif`; `radius` `24px` → `16px`.
No colour had to be shifted for contrast.

Still to judge by eye: light buttons use the darker `#b85c00` rather than the brighter `#e87500` the site fills them with; the dark variant's dark labels on orange; the dark variant, which the site does not have.
