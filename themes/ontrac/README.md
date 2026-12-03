# OnTrac theme

Theme `carrier_ontrac` for Open Parcels: the look of OnTrac's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.ontrac.com/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#d22730`, second colour `#101820` (glow and reached map route), page background `#ffffff`.
- Corners: `50px` radius, after the site's buttons and cards.
- Font: system stack `"OnTrac-Regular", "Helvetica Neue", "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d22730` with `#ffffff` labels, page `#ffffff`, text `#101820`.
- Dark: accent `#d22730` with `#ffffff` labels, page `#0b1016`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
