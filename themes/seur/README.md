# SEUR theme

Theme `carrier_seur` for Open Parcels: the look of SEUR's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.seur.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.seur.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: blue panels, orange buttons, thin headings.
- Brand colours used: accent `#1d4fa0`, second colour `#e55c24` (glow and reached map route), page background `#ffffff`.
- Corners: `2px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#1d4fa0` with `#ffffff` labels, page `#f8fafc`, text `#111722`.
- Dark: accent `#1d4fa0` with `#ffffff` labels, page `#0d131c`, text `#f3f4f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
