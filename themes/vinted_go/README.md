# Vinted Go theme

Theme `carrier_vinted_go` for Open Parcels: the look of Vinted Go's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://vintedgo.com/fr?country=fr&region=europe taken on 2026-12-03 (`shots/vinted_go.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#004654`, second colour `#fbdf19` (glow and reached map route), page background `#f2f3f2`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `"V-Inter", Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#004654` with `#ffffff` labels, page `#f2f3f2`, text `#112e33`.
- Dark: accent `#277e90` with `#ffffff` labels, page `#071a1e`, text `#f2f3f2`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
