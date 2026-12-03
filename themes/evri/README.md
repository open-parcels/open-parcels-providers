# Evri theme

Theme `carrier_evri` for Open Parcels: the look of Evri's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.evri.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#007bc4`, second colour `#00014d` (glow and reached map route), page background `#eef2f4`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `Poppins, "Segoe UI", Arial, Helvetica, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#007bc4` with `#ffffff` labels, page `#eef2f4`, text `#00014d`.
- Dark: accent `#53efef` with `#00014d` labels, page `#05072b`, text `#f3f5f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
