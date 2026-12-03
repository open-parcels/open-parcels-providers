# Packeta theme

Theme `carrier_packeta` for Open Parcels: the look of Packeta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.packeta.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ba1b02`, second colour `#c4ab8f` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `Ubuntu, Roboto, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ba1b02` with `#ffffff` labels, page `#ffffff`, text `#202020`.
- Dark: accent `#d63a20` with `#ffffff` labels, page `#170b09`, text `#f6f4f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
