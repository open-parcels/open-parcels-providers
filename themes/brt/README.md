# BRT theme

Theme `carrier_brt` for Open Parcels: the look of BRT's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.brt.it/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#dc0032`, second colour `#414042` (glow and reached map route), page background `#ffffff`.
- Corners: `7px` radius, after the site's buttons and cards.
- Font: system stack `"Pluto Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#dc0032` with `#ffffff` labels, page `#ffffff`, text `#414042`.
- Dark: accent `#dc0032` with `#ffffff` labels, page `#1c1c1d`, text `#f6f3f4`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
