# An Post theme

Theme `carrier_an_post` for Open Parcels: the look of An Post's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.anpost.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#008755`, second colour `#94eb5a` (glow and reached map route), page background `#ffffff`.
- Corners: `5px` radius, after the site's buttons and cards.
- Font: system stack `"AnPost Sans", Poppins, "Segoe UI", system-ui, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#008755` with `#ffffff` labels, page `#ffffff`, text `#1b1e1c`.
- Dark: accent `#008755` with `#ffffff` labels, page `#00221c`, text `#f3f6f5`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
