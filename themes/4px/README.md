# 4PX theme

Theme `carrier_4px` for Open Parcels: the look of 4PX's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.4px.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#005adc`, second colour `#f39800` (glow and reached map route), page background `#f5f5f5`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Microsoft YaHei", "PingFang SC", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#005adc` with `#ffffff` labels, page `#f5f5f5`, text `#333333`.
- Dark: accent `#005adc` with `#ffffff` labels, page `#0d121c`, text `#f3f4f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
