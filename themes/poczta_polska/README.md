# Poczta Polska theme

Theme `carrier_poczta_polska` for Open Parcels: the look of Poczta Polska's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.poczta-polska.pl/ taken on 2026-12-03 (`shots/poczta_polska.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#c43c2b`, second colour `#050049` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `"Atkinson Hyperlegible", "Segoe UI", Verdana, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#c43c2b` with `#ffffff` labels, page `#ffffff`, text `#050049`.
- Dark: accent `#c43c2b` with `#ffffff` labels, page `#0b0a1f`, text `#f4f4f7`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
