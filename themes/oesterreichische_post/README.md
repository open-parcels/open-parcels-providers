# Österreichische Post theme

Theme `carrier_oesterreichische_post` for Open Parcels: the look of Österreichische Post's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.post.at/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0078c8`, second colour `#ffdc00` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `"PostSans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0078c8` with `#ffffff` labels, page `#ffffff`, text `#222222`.
- Dark: accent `#0078c8` with `#ffffff` labels, page `#121212`, text `#f3f5f7`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
