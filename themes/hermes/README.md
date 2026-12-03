# Hermes theme

Theme `carrier_hermes` for Open Parcels: the look of Hermes's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.myhermes.de/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0091cd`, second colour `#e9530e` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `"Circular Hermes Web Regular", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#007db4` with `#ffffff` labels, page `#ffffff`, text `#3c3c41`.
- Dark: accent `#007db4` with `#ffffff` labels, page `#1b1c20`, text `#f3f5f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
