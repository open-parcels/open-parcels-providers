# Canada Post theme

Theme `carrier_canadapost` for Open Parcels: the look of Canada Post's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.canadapost-postescanada.ca/cpc/en/home.page on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e4002b`, second colour `#003087` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `Canadiana, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e4002b` with `#ffffff` labels, page `#ffffff`, text `#2a2a2a`.
- Dark: accent `#e4002b` with `#ffffff` labels, page `#141414`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
