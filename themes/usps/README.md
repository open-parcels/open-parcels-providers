# USPS theme

Theme `carrier_usps` for Open Parcels: the look of USPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.usps.com/ taken on 2026-12-03 (`shots/usps.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#004b87`, second colour `#005ea2` (glow and reached map route), page background `#ffffff`.
- Corners: `5px` radius, after the site's buttons and cards.
- Font: system stack `Inter, "Segoe UI", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#004b87` with `#ffffff` labels, page `#ffffff`, text `#202020`.
- Dark: accent `#336fa8` with `#ffffff` labels, page `#0a1421`, text `#f7f7f7`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
