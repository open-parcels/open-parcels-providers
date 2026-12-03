# FedEx theme

Theme `carrier_fedex` for Open Parcels: the look of FedEx's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.fedex.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#4d148c`, second colour `#ff6200` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `FedExSans, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#4d148c` with `#ffffff` labels, page `#ffffff`, text `#333333`.
- Dark: accent `#ff6200` with `#171b21` labels, page `#130c1d`, text `#f5f3f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
