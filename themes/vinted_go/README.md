# Vinted Go theme

Theme `carrier_vinted_go` for Open Parcels: the look of Vinted Go's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://vintedgo.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://vintedgo.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: dark teal header, teal lockers, dark teal pill button.
- Brand colours used: accent `#0f5867`, second colour `#2a8fa0` (glow and reached map route), page background `#ffffff`.
- Corners: `20px` radius, after the site's buttons and cards.
- Font: system stack `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0f5867` with `#ffffff` labels, page `#f8fafa`, text `#111f22`.
- Dark: accent `#0f5867` with `#ffffff` labels, page `#0d191c`, text `#f3f6f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
