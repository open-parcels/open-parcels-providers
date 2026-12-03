# Quickpac theme

Theme `carrier_quickpac` for Open Parcels: the look of Quickpac's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.quickpac.ch/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.quickpac.ch/ taken 2026-12-02; kept outside the repository. Note: redirects to Quickmail.
- What was taken from it: teal band, white page, heavy black headings, square corners.
- Brand colours used: accent `#1f6f80`, second colour `#2f8193` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `"Helvetica Neue", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#1f6f80` with `#ffffff` labels, page `#f8fbfb`, text `#111f22`.
- Dark: accent `#1f6f80` with `#ffffff` labels, page `#0d191c`, text `#f3f6f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
