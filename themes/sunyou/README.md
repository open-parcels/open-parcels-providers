# Sunyou theme

Theme `carrier_sunyou` for Open Parcels: the look of Sunyou's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.sypost.net/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.sypost.net/ taken 2026-12-02; kept outside the repository.
- What was taken from it: saturated blue hero, green track button, square corners.
- Brand colours used: accent `#1446ff`, second colour `#19b34a` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#1446ff` with `#ffffff` labels, page `#f8f9ff`, text `#111422`.
- Dark: accent `#1446ff` with `#ffffff` labels, page `#0d101c`, text `#f3f4f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
