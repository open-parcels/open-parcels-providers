# Matkahuolto theme

Theme `carrier_matkahuolto` for Open Parcels: the look of Matkahuolto's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.matkahuolto.fi/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#001e60`, second colour `#f04e7d` (glow and reached map route), page background `#ffffff`.
- Corners: `32px` radius, after the site's buttons and cards.
- Font: system stack `Poppins, "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#001e60` with `#ffffff` labels, page `#ffffff`, text `#001e60`.
- Dark: accent `#2073de` with `#ffffff` labels, page `#000c26`, text `#f3f4f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
