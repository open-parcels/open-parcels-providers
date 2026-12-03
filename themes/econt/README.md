# Econt theme

Theme `carrier_econt` for Open Parcels: the look of Econt's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.econt.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#234182`, second colour `#212121` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#234182` with `#ffffff` labels, page `#ffffff`, text `#424242`.
- Dark: accent `#4474cd` with `#ffffff` labels, page `#121316`, text `#f3f4f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
