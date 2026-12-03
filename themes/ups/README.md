# UPS theme

Theme `carrier_ups` for Open Parcels: the look of UPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.ups.com/ (homepage HTML fetched once on 2026-12-02).
- No usable screenshot of https://www.ups.com/ on 2026-12-02 (Access denied); colours come from the sources below.
- What was taken from it: no screenshot; UPS brown and gold.
- Brand colours used: accent `#ffb500`, second colour `#351c15` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffb500` with `#221d11` labels, page `#fffdf7`, text `#221d11`.
- Dark: accent `#ffb500` with `#000000` labels, page `#1c170d`, text `#f6f5f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
