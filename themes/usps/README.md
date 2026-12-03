# USPS theme

Theme `carrier_usps` for Open Parcels: the look of USPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.usps.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.usps.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: navy blue bars and panels, red accents, square corners.
- Brand colours used: accent `#004b87`, second colour `#e71921` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#004b87` with `#ffffff` labels, page `#f7fafb`, text `#111a22`.
- Dark: accent `#004b87` with `#ffffff` labels, page `#0d151c`, text `#f3f5f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
