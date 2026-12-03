# SEUR theme

Theme `carrier_seur` for Open Parcels: the look of SEUR's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.seur.com/es/index.html taken on 2026-12-03 (`shots/seur.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e9502a`, second colour `#0063b3` (glow and reached map route), page background `#ffffff`.
- Corners: `2px` radius, after the site's buttons and cards.
- Font: system stack `PlutoSans, "Segoe UI", Arial, Helvetica, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d93d16` with `#ffffff` labels, page `#ffffff`, text `#404142`.
- Dark: accent `#e9502a` with `#111111` labels, page `#0b1622`, text `#f0f0f0`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
