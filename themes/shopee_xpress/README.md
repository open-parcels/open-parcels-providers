# Shopee Xpress theme

Theme `carrier_shopee_xpress` for Open Parcels: the look of Shopee Xpress's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://spx.co.id/id taken on 2026-12-03 (`shots/shopee_xpress.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ee4d2d`, second colour `#303844` (glow and reached map route), page background `#ffffff`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `ShopeeFont, Roboto, "Segoe UI", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#dd3311` with `#ffffff` labels, page `#ffffff`, text `#303844`.
- Dark: accent `#ee4d2d` with `#111111` labels, page `#14171c`, text `#f5f6f9`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
