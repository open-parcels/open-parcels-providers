# GoBolt theme

Theme `carrier_gobolt` for Open Parcels: the look of GoBolt's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.gobolt.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffbd5d`, second colour `#00282b` (glow and reached map route), page background `#ffffff`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `Poppins, "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffbd5d` with `#00282b` labels, page `#ffffff`, text `#00282b`.
- Dark: accent `#ffbd5d` with `#00282b` labels, page `#041f21`, text `#f6f5f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
