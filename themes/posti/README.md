# Posti theme

Theme `carrier_posti` for Open Parcels: the look of Posti's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posti.fi/ taken on 2026-12-03 (`shots/posti.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e87500`, second colour `#2a2b2d` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `"Posti Font", "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#b85c00` with `#ffffff` labels, page `#ffffff`, text `#2a2b2d`.
- Dark: accent `#e87500` with `#111111` labels, page `#161718`, text `#f6f5f3`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
