# La Poste theme

Theme `carrier_la_poste` for Open Parcels: the look of La Poste's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.laposte.fr/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffcb00`, second colour `#003da5` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `Roboto, Montserrat, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcb00` with `#003da5` labels, page `#ffffff`, text `#282828`.
- Dark: accent `#ffcb00` with `#0c1526` labels, page `#0c1526`, text `#f7f6f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
