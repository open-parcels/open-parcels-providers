# DHL theme

Theme `carrier_dhl` for Open Parcels: the look of DHL's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.dhl.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#d40511`, second colour `#ffcc00` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `Delivery, Verdana, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d40511` with `#ffffff` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#d40511` with `#ffffff` labels, page `#121212`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
