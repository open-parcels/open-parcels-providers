# Planzer theme

Theme `carrier_planzer` for Open Parcels: the look of Planzer's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.planzer.ch/ (homepage HTML fetched once on 2026-12-02).
- No usable screenshot of https://www.planzer.ch/ on 2026-12-02 (Cloudflare bot check); colours come from the sources below.
- What was taken from it: no screenshot; red from the brand (not verified on the site); Quickpac sister site uses square corners.
- Brand colours used: accent `#d6001c`, second colour `#333333` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d6001c` with `#ffffff` labels, page `#fef7f8`, text `#221113`.
- Dark: accent `#d6001c` with `#ffffff` labels, page `#1c0d0f`, text `#f6f3f4`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
