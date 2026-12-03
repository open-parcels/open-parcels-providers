# Shopee Xpress theme

Theme `carrier_shopee_xpress` for Open Parcels: the look of Shopee Xpress's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://spx.co.id/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://spx.co.id/ taken 2026-12-02; kept outside the repository.
- What was taken from it: white page, orange logo and search button, grey cards.
- Brand colours used: accent `#ee4d2d`, second colour `#303844` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ee4d2d` with `#221411` labels, page `#fefaf9`, text `#221411`.
- Dark: accent `#ee4d2d` with `#000000` labels, page `#1c100d`, text `#f6f4f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
