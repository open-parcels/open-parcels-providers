# Hrvatska pošta theme

Theme `carrier_hrvatska_posta` for Open Parcels: the look of Hrvatska pošta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posta.hr/ on 2026-12-02.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#fed431`, second colour `#e52521` (glow and reached map route), page background `#ffffff`.
- Corners: `6px` radius, after the site's buttons and cards.
- Font: system stack `"PF Square Sans Pro", "Segoe UI", "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#fed431` with `#1f1f1f` labels, page `#ffffff`, text `#1f1f1f`.
- Dark: accent `#fed431` with `#111111` labels, page `#141414`, text `#f6f6f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
