# Aramex theme

Theme `carrier_aramex` for Open Parcels: the look of Aramex's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.aramex.com.au/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#dc291e`, second colour `#3e3e40` (glow and reached map route), page background `#f6f6f6`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", "Segoe UI", Arial, Helvetica, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#dc291e` with `#ffffff` labels, page `#f6f6f6`, text `#2b2b2d`.
- Dark: accent `#dc291e` with `#ffffff` labels, page `#1d1d1f`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
