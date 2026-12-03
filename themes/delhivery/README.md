# Delhivery theme

Theme `carrier_delhivery` for Open Parcels: the look of Delhivery's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.delhivery.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ff3131`, second colour `#101218` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"IBM Plex Sans", Archivo, "Segoe UI", system-ui, Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#101218` with `#ffffff` labels, page `#ffffff`, text `#27272a`.
- Dark: accent `#ff3131` with `#101218` labels, page `#0b0c10`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
