# Sameday theme

Theme `carrier_sameday` for Open Parcels: the look of Sameday's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://sameday.ro/ taken on 2026-12-03 (`shots/sameday.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e92427`, second colour `#b21f24` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `Inter, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e91a1d` with `#ffffff` labels, page `#ffffff`, text `#212121`.
- Dark: accent `#e91a1d` with `#ffffff` labels, page `#170c0c`, text `#f4f4f4`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
