# Posten theme

Theme `carrier_posten_bring` for Open Parcels: the look of Posten's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posten.no/ taken on 2026-12-03 (`shots/posten_bring.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e32d22`, second colour `#4a1011` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `"Posten Sans", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d32a20` with `#ffffff` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#e32d22` with `#ffffff` labels, page `#1a0b0b`, text `#fff1ef`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
