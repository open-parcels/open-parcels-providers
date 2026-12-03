# Spee-Dee Delivery theme

Theme `carrier_speedee` for Open Parcels: the look of Spee-Dee Delivery's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.speedeedelivery.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.speedeedelivery.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: black top bar, red buttons and links, uppercase slab headings, square corners.
- Brand colours used: accent `#e2231a`, second colour `#1a1a1a` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e2231a` with `#ffffff` labels, page `#fef8f8`, text `#221111`.
- Dark: accent `#e2231a` with `#ffffff` labels, page `#1c0e0d`, text `#f6f3f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
