# Slovenská pošta theme

Theme `carrier_slovenska_posta` for Open Parcels: the look of Slovenská pošta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posta.sk/ taken on 2026-12-03 (`shots/slovenska_posta.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#f9bb01`, second colour `#1c2024` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `"sp-font-var", ui-sans-serif, system-ui, "Segoe UI", sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#f9bb01` with `#1c2024` labels, page `#ffffff`, text `#1c2024`.
- Dark: accent `#f9bb01` with `#1c2024` labels, page `#131518`, text `#f6f6f9`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
