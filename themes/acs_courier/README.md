# ACS Courier theme

Theme `carrier_acs_courier` for Open Parcels: the look of ACS Courier's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.acscourier.net/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e3001c`, second colour `#ffe200` (glow and reached map route), page background `#efefef`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `Roboto, "Helvetica Neue", "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e3001c` with `#ffffff` labels, page `#efefef`, text `#212529`.
- Dark: accent `#e3001c` with `#ffffff` labels, page `#131313`, text `#f5f5f5`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
