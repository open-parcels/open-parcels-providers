# PPL theme

Theme `carrier_ppl_cz` for Open Parcels: the look of PPL's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.ppl.cz/ taken on 2026-12-03 (`shots/ppl_cz.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#004b93`, second colour `#2574c3` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `Roboto, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#004b93` with `#ffffff` labels, page `#ffffff`, text `#171717`.
- Dark: accent `#2574c3` with `#ffffff` labels, page `#04172b`, text `#f2f6f9`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
