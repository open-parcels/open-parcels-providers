# Amazon Shipping theme

Theme `carrier_amazon_shipping` for Open Parcels: the look of Amazon Shipping's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://shipping.amazon.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0578ff`, second colour `#ff9900` (glow and reached map route), page background `#ffffff`.
- Corners: `5px` radius, after the site's buttons and cards.
- Font: system stack `"Amazon Ember Display", "Amazon Ember", Arial, "Helvetica Neue", sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#006ff0` with `#ffffff` labels, page `#ffffff`, text `#161d26`.
- Dark: accent `#006ff0` with `#ffffff` labels, page `#0f141a`, text `#ffffff`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
