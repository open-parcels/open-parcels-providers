# GLS theme

Theme `carrier_gls` for Open Parcels: the look of GLS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://gls-group.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#061ab1`, second colour `#ffd100` (glow and reached map route), page background `#ffffff`.
- Corners: `10px` radius, after the site's buttons and cards.
- Font: system stack `NewsonGLS, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#061ab1` with `#ffffff` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#ffd100` with `#000000` labels, page `#060b2e`, text `#f3f4f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
