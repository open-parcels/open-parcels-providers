# PostNord theme

Theme `carrier_postnord` for Open Parcels: the look of PostNord's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.postnord.com/ taken on 2026-12-03 (`shots/postnord.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#005d92`, second colour `#00a0d6` (glow and reached map route), page background `#ffffff`.
- Corners: `20px` radius, after the site's buttons and cards.
- Font: system stack `"PostNord Sans", "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#005d92` with `#ffffff` labels, page `#ffffff`, text `#1e1e1e`.
- Dark: accent `#00a0d6` with `#111111` labels, page `#0a1a36`, text `#f2f2f2`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
