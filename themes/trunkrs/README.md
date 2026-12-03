# Trunkrs theme

Theme `carrier_trunkrs` for Open Parcels: the look of Trunkrs's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://trunkrs.nl/ taken on 2026-12-03 (`shots/trunkrs.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#2ce27e`, second colour `#8664ff` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `"Red Hat Text", "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#2ce27e` with `#220c4a` labels, page `#ffffff`, text `#220c4a`.
- Dark: accent `#2ce27e` with `#220c4a` labels, page `#120624`, text `#f4f7fc`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
