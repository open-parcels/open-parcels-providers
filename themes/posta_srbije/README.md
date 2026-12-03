# Pošta Srbije theme

Theme `carrier_posta_srbije` for Open Parcels: the look of Pošta Srbije's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posta.rs/ taken on 2026-12-03 (`shots/posta_srbije.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0c4076`, second colour `#fbba00` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0c4076` with `#ffffff` labels, page `#ffffff`, text `#333333`.
- Dark: accent `#3f6893` with `#ffffff` labels, page `#0d1520`, text `#f3f5f6`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
