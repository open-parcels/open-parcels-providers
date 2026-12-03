# Česká pošta theme

Theme `carrier_ceska_posta` for Open Parcels: the look of Česká pošta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.ceskaposta.cz/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#002776`, second colour `#fece22` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#002776` with `#ffffff` labels, page `#ffffff`, text `#141b31`.
- Dark: accent `#3261c0` with `#ffffff` labels, page `#0a1022`, text `#f3f4f7`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
