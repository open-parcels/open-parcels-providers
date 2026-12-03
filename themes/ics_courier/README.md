# ICS Courier theme

Theme `carrier_ics_courier` for Open Parcels: the look of ICS Courier's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.icscourier.ca/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#004b8e`, second colour `#d93835` (glow and reached map route), page background `#ffffff`.
- Corners: `5px` radius, after the site's buttons and cards.
- Font: system stack `Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#004b8e` with `#ffffff` labels, page `#ffffff`, text `#0d1c2b`.
- Dark: accent `#1d63b0` with `#ffffff` labels, page `#0a1520`, text `#f3f5f7`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
