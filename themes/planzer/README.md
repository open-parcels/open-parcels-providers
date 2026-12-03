# Planzer theme

Theme `carrier_planzer` for Open Parcels: the look of Planzer's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.planzer.ch/en/ taken on 2026-12-03 (`shots/planzer.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#a71923`, second colour `#16667a` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#a71923` with `#ffffff` labels, page `#ffffff`, text `#333333`.
- Dark: accent `#a71923` with `#ffffff` labels, page `#151213`, text `#f6f3f4`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
