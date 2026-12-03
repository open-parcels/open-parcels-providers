# Spee-Dee Delivery theme

Theme `carrier_speedee` for Open Parcels: the look of Spee-Dee Delivery's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://speedeedelivery.com/ taken on 2026-12-03 (`shots/speedee.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ff4734`, second colour `#303030` (glow and reached map route), page background `#ffffff`.
- Corners: `3px` radius, after the site's buttons and cards.
- Font: system stack `PilcrowSoft, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e81300` with `#ffffff` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#ff4734` with `#111111` labels, page `#121212`, text `#f3f3f3`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
