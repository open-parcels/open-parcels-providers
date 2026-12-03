# Purolator theme

Theme `carrier_purolator` for Open Parcels: the look of Purolator's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.purolator.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.purolator.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: red logo, navy buttons, white floating nav over photo.
- Brand colours used: accent `#d71a35`, second colour `#1c2a6b` (glow and reached map route), page background `#ffffff`.
- Corners: `2px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d71a35` with `#ffffff` labels, page `#fef8f9`, text `#221113`.
- Dark: accent `#d71a35` with `#ffffff` labels, page `#1c0d0f`, text `#f6f3f4`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
