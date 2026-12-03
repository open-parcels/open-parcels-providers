# Quickpac theme

Theme `carrier_quickpac` for Open Parcels: the look of Quickpac's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://quickpac.ch/de taken on 2026-12-03 (`shots/quickpac.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#34a02e`, second colour `#18687d` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `futura-pt, Futura, "Century Gothic", "Segoe UI", sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#2d8427` with `#ffffff` labels, page `#ffffff`, text `#374151`.
- Dark: accent `#34a02e` with `#111111` labels, page `#0f170e`, text `#f0f7e9`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
