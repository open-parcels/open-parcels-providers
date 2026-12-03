# InPost theme

Theme `carrier_inpost` for Open Parcels: the look of InPost's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://inpost.pl/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffcd00`, second colour `#3c3c3c` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `Montserrat, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcd00` with `#000000` labels, page `#ffffff`, text `#3c3c3c`.
- Dark: accent `#ffcd00` with `#111111` labels, page `#161616`, text `#f6f6f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
