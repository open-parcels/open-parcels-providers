# Helthjem: style brief

Looked at https://helthjem.no/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/helthjem.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Norwegian home-delivery network Helthjem: warm, soft and friendly. A warm off-white `#faf7f5` header with the amber box logo, an orange-red pill "Logg inn", and round icon buttons (Sporing outlined, Sende pakke filled green, Meny hamburger); a butter-yellow `#ffe7af` notice band; then a big cream `#fff8ea` rounded card with a dark-green headline "Send pakke", a green pill "Send pakke nå", and a hand-drawn illustration of a woman in a green robe holding a parcel, followed by a mint `#bce0c8` rounded card "Spor pakken din". A Cookiebot dialog is open in the screenshot.

## 2. Colour roles

- Brand/primary: Helthjem green `#297154` (headings, primary pills, Sende pakke icon button).
- Secondary: orange-red `#ff5a2c`-ish (Logg inn pill, illustration accents, heart), amber logo `#ffb202`.
- Backgrounds: warm white `#faf7f5` header (1px `#e8e0db` bottom border), cream `#fff8ea` hero card (~51%), white (~39%), butter `#ffe7af` notice/footer (~11%), mint `#bce0c8` (~7%).
- Text: black body, deep plum-black `#1b000c`/`#2f000a`/`#08000c` headings; white on green.
- Purple `#42319d` belongs to the Cookiebot dialog.

## 3. Typography

- Families: Buenos Aires (headings, buttons), Inter (UI text); Lexend Deca and VeryVerySans also loaded. Stack: `"Buenos Aires", buenosAires, Inter, "Segoe UI", Arial, sans-serif`.
- H1 36px/58.5px weight 700 green; H2 24px/39px weight 700; H3 18px weight 500; nav/body 16px/24px; pill labels 16–18px.
- Sentence case; friendly rounded geometric feel.

## 4. Shape and spacing

- Big rounded cards (~32px radius); full pills for buttons; round 44px icon buttons with labels underneath.
- Header 81px; content width ~1350px (124–1476px). Airy, soft.

## 5. Components

- Header: logo, orange Logg inn pill with smile icon, Sporing (outlined circle), Sende pakke (green filled circle), Meny.
- Notice band: centred two-line message with emoji.
- Hero card: headline, sub-line, green pill CTA, illustration.
- Tracking card "Spor pakken din" on mint.
- FAQ with a green pill "Se alle spørsmål"; butter footer.

## 6. Imagery and icons

Hand-drawn, flat character illustrations with green/orange/yellow accents and a rainbow arc; simple line icons.

## 7. Theme mapping

- `accent` = Helthjem green `#297154` with white labels (about 6:1).
- Second colour: orange-red `#ff5a2c` for the glow and reached route.
- `bg` warm `#faf7f5` with white panels, `text` `#1b000c`, muted `#5e5652`.
- Dark variant: green-black `#0f1512` with `#1a241f` panels; accent lightened to `#5fb38f` with a dark label.
- Radius 16px (cards on the site are larger, buttons are pills); Buenos Aires stack.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#faf7f5` | `#ffffff` | `#1b000c` (18.7:1) | `#5e5652` (6.7:1) | `#297154` / `#ffffff` (5.9:1) | `#1f5741` (7.9:1) |
| dark | `#0f1512` | `#1a241f` | `#f3f6f5` (17.0:1) | `#a1a5a3` (6.4:1) | `#5fb38f` / `#08130e` (7.5:1) | `#8fcab1` (8.5:1) |

Changed from the draft: light `bg` `#f6f2e7` → `#faf7f5`; light `accent` `#1f7a4d` → `#297154`; light `text` `#11221a` → `#1b000c`; dark `bg` `#0d1c14` → `#0f1512`; dark `accent` `#1f7a4d` → `#5fb38f`; `font` `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif` → `"Buenos Aires", buenosAires, Inter, "Segoe UI", Arial, sans-serif`; `radius` `20px` → `16px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: cream `#fff8ea` and mint `#bce0c8` card tints are not expressible except via panels; the orange Logg inn pill as an alternative accent.
