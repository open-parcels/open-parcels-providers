# Magyar Posta theme

Theme `carrier_magyar_posta` for Open Parcels: the look of Magyar Posta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posta.hu/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#01835b`, second colour `#1a5632` (glow and reached map route), page background `#f4f4f4`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `Avenir, "Avenir Next", "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#01835b` with `#ffffff` labels, page `#f4f4f4`, text `#333333`.
- Dark: accent `#01835b` with `#ffffff` labels, page `#0c1a13`, text `#f3f6f5`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
