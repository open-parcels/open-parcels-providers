# TIPSA theme

Theme `carrier_tipsa` for Open Parcels: the look of TIPSA's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.tip-sa.com/es taken on 2026-12-03 (`shots/tipsa.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#fe5000`, second colour `#001e62` (glow and reached map route), page background `#ffffff`.
- Corners: `3px` radius, after the site's buttons and cards.
- Font: system stack `univia-pro, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d64000` with `#ffffff` labels, page `#ffffff`, text `#111111`.
- Dark: accent `#fe5000` with `#111111` labels, page `#060d22`, text `#f2f2f2`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
