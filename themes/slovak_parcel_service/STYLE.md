# SPS: style brief

Looked at https://www.sps-sro.sk/en in LibreWolf (desktop, 1600×900 viewport) on 2026-12-03; screenshot `shots/slovak_parcel_service.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Warm, illustrated Slovak courier site (redirects to /en, partly still in Slovak): an orange fraud-warning strip across the top, a light grey utility bar (company name, Contact, SK | EN with EN in orange), a white header with the orange-swoosh 'Slovak Parcel Service' logo, bold slate nav and an outlined 'Webship' pill; then a pale grey line-drawing of the Bratislava skyline behind two cards — an orange gradient card with the white logo and 'Slovak Parcel Service – the network that never sleeps', and a white 'mySPS' tracking card with a rounded input, an orange gradient 'Search in MySPS' button and a cartoon courier in an orange cap. Further cards show an illustrated van and Balíkovo parcel locker. The cookie box (white, outlined and filled orange buttons) sits bottom left.

## 2. Colour roles

- SPS orange `#f58220` (logo, warning strip, cookie buttons, EN, links like 'Čo je mySPS?'), with gradients from `#ffb476` to `#f47216` on the hero card and search button.
- Slate `#43515a`: the second logo colour, nav, headings and body text, the illustrated courier's uniform.
- Backgrounds: page `#f8f9fa`, white cards, light grey `#eceef0` utility bar and skyline drawing.
- Text: `#43515a` body, `#212121` for some labels, white on orange.

## 3. Typography

- Families: 'PostSans' for UI and body, 'Montserrat' for the hero card's h1. Stack: `PostSans, Montserrat, "Segoe UI", Arial, sans-serif`.
- Card h2 28px / 37px weight 700; mySPS title 20px weight 700; hero h1 22px weight 500 white; nav 16px weight 600; body 16px / 34px (very airy); buttons 14–15px.
- Sentence case.

## 4. Shape and spacing

- Rounded cards ~12px with soft shadows; input and search button 10px; Webship pill 12px; cookie buttons 2px.
- Warning strip 32px, utility bar 32px, header 80px; content 1426px (87–1513px).
- Medium density, illustration-led.

## 5. Components

- Warning strip with bold link; utility bar; header with logo, nav and Webship pill.
- Hero: orange gradient intro card + white mySPS tracking card with input, gradient search button and link row, cartoon courier.
- Feature cards: Balíkovo lockers with van illustration, 'Package ride that saves your budget' text card.
- Cookie box bottom left.

## 6. Imagery and icons

Flat grey line drawings of Bratislava landmarks; flat vector illustrations of a courier, a dark van and lockers with orange branding; the orange swoosh mark.

## 7. Theme mapping

- `accent` = SPS orange `#f58220` kept exact, with a dark `#212121` label: white on this orange is only 2.6:1, and darkening it enough for white would turn it brown.
- Second colour: slate `#43515a` for the glow and reached route.
- `bg` `#f8f9fa`, panels white, `text` `#212121`, muted a slate `#4f5d66`.
- Dark variant: slate-black `#14181b` with `#20262a` panels, same orange with a near-black label.
- Radius 12px; PostSans/Montserrat stack.

Resulting values. Both variants pass every pair of the server's contrast check (`CONTRAST-RULES.ts`,
run with `tools/check-contrast.mts`): text, text-soft, muted, accent-hover and the status colours at
least 4.5:1 as text on the page and on the translucent panel; the label on the accent at least
4.5:1; the focus ring at least 3:1 on both.

| Variant | bg | panel-solid | text | muted | accent / label | accent-hover (text) | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#f8f9fa` | `#ffffff` | `#212121` (15.3:1) | `#4f5d66` (6.4:1) | `#f58220` / `#212121` (6.2:1) | `#b05b0b` (4.6:1) | `#e26f0b` (3.1:1) |
| dark | `#14181b` | `#20262a` | `#f8f9fa` (15.0:1) | `#a6a8aa` (6.6:1) | `#f58220` / `#111111` (7.3:1) | `#f79847` (7.2:1) | `#f8a864` (8.1:1) |

Changed from the draft: light `bg` `#fffbf8` → `#f8f9fa`; light `text` `#221911` → `#212121`; dark `bg` `#1c140d` → `#14181b`; dark `text` `#f6f5f3` → `#f8f9fa`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `PostSans, Montserrat, "Segoe UI", Arial, sans-serif`; `radius` `4px` → `12px`.
Contrast adjustments: light accent-hover #f1750b -> #b05b0b (4.5:1 as text on page and panel).

Still to judge by eye: the site writes white on orange (low contrast) while the theme uses dark labels; light-variant links and focus become a dark brown-orange; the dark variant, which the site does not have.
