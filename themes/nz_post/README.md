# NZ Post theme

Theme `carrier_nz_post` for Open Parcels: the look of NZ Post's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.nzpost.co.nz/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0033a0`, second colour `#e4002b` (glow and reached map route), page background `#ffffff`.
- Corners: `10px` radius, after the site's buttons and cards.
- Font: system stack `"NZPSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0033a0` with `#ffffff` labels, page `#ffffff`, text `#1c2023`.
- Dark: accent `#2a64e0` with `#ffffff` labels, page `#020f22`, text `#f3f4f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
