# PostNL theme

Theme `carrier_postnl` for Open Parcels: the look of PostNL's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.postnl.nl/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e75204`, second colour `#4e4ee2` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Hanken Grotesk", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ce4804` with `#ffffff` labels, page `#ffffff`, text `#1f1e2f`.
- Dark: accent `#f26a1f` with `#111111` labels, page `#0c0e22`, text `#f6f5f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
