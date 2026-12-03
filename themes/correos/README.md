# Correos theme

Theme `carrier_correos` for Open Parcels: the look of Correos's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.correos.es/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffcd00`, second colour `#002e6d` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `Cartero, "Helvetica Neue", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcd00` with `#002e6d` labels, page `#ffffff`, text `#333333`.
- Dark: accent `#ffcd00` with `#002e6d` labels, page `#0b1220`, text `#f6f6f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
