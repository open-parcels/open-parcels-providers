# Airmee theme

Theme `carrier_airmee` for Open Parcels: the look of Airmee's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.airmee.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#fff066`, second colour `#bfc0d2` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `"Unica77 LL TT", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#fff066` with `#000000` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#fff066` with `#000000` labels, page `#0d0d10`, text `#ffffff`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
