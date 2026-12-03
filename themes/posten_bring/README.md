# Posten theme

Theme `carrier_posten_bring` for Open Parcels: the look of Posten's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.posten.no/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.posten.no/ taken 2026-12-02; kept outside the repository.
- What was taken from it: red logo and red buttons, dark photo, rounded cards.
- Brand colours used: accent `#e32d22`, second colour `#2b2b2b` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e32d22` with `#ffffff` labels, page `#fef9f8`, text `#221211`.
- Dark: accent `#e32d22` with `#000000` labels, page `#1c0e0d`, text `#f6f3f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
