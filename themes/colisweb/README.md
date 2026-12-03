# Colisweb theme

Theme `carrier_colisweb` for Open Parcels: the look of Colisweb's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.colisweb.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#15cbe3`, second colour `#ff1e44` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `"Public Sans", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#15cbe3` with `#131626` labels, page `#ffffff`, text `#131626`.
- Dark: accent `#15cbe3` with `#0d1018` labels, page `#0d1018`, text `#f3f6f6`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
