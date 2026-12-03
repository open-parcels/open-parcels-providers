# SPS theme

Theme `carrier_slovak_parcel_service` for Open Parcels: the look of SPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.sps-sro.sk/ (homepage HTML fetched once on 2026-12-02).
- No usable screenshot of https://www.sps-sro.sk/ on 2026-12-02 (blank page (app did not render)); colours come from the sources below.
- What was taken from it: no usable screenshot; orange #f58220 and slate #43515a from the site's main CSS.
- Brand colours used: accent `#f58220`, second colour `#43515a` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#f58220` with `#221911` labels, page `#fffbf8`, text `#221911`.
- Dark: accent `#f58220` with `#000000` labels, page `#1c140d`, text `#f6f5f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
