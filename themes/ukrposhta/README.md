# Ukrposhta theme

Theme `carrier_ukrposhta` for Open Parcels: the look of Ukrposhta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.ukrposhta.ua/ (homepage HTML fetched once on 2026-12-02).
- No usable screenshot of https://www.ukrposhta.ua/ on 2026-12-02 (service unavailable page); colours come from the sources below.
- What was taken from it: yellow header and grey page of the error page.
- Brand colours used: accent `#ffcc00`, second colour `#2b2b2b` (glow and reached map route), page background `#f4f4f4`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcc00` with `#221f11` labels, page `#f4f3ed`, text `#221f11`.
- Dark: accent `#ffcc00` with `#000000` labels, page `#1c190d`, text `#f6f6f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
