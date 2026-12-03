# Poste Italiane theme

Theme `carrier_poste_italiane` for Open Parcels: the look of Poste Italiane's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.poste.it/ taken on 2026-12-03 (`shots/poste_italiane.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#0047bb`, second colour `#eedc00` (glow and reached map route), page background `#fdfdfd`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `Inter, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0047bb` with `#ffffff` labels, page `#fdfdfd`, text `#1a1c1e`.
- Dark: accent `#0047bb` with `#ffffff` labels, page `#0c1220`, text `#f2f8ff`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
