# Amazon theme

Theme `carrier_amazon` for Open Parcels: the look of Amazon's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.amazon.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffd814`, second colour `#ff9900` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `"Amazon Ember", Arial, "Helvetica Neue", sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffd814` with `#0f1111` labels, page `#ffffff`, text `#0f1111`.
- Dark: accent `#ffd814` with `#0f1111` labels, page `#131921`, text `#ffffff`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
