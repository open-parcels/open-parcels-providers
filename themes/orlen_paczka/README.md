# ORLEN Paczka theme

Theme `carrier_orlen_paczka` for Open Parcels: the look of ORLEN Paczka's website, light and dark. No logos, images or bundled fonts.

## Sources

- https://www.orlenpaczka.pl/ still blocked in LibreWolf on 2026-12-02 (the site showed only a maintenance page ('Serwis chwilowo niedostępny', planned works until 2:00); shots/orlen_paczka.png shows that page, not the real homepage); no screenshot, values from brand colours.
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#e2231a`, second colour `#32373c` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e2231a` with `#ffffff` labels, page `#ffffff`, text `#1f2326`.
- Dark: accent `#e2231a` with `#ffffff` labels, page `#170c0b`, text `#f6f3f3`.
- Text, muted, link and focus colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
