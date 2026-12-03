# Pošta Slovenije theme

Theme `carrier_posta_slovenije` for Open Parcels: the look of Pošta Slovenije's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.posta.si/zasebno taken on 2026-12-03 (`shots/posta_slovenije.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffd541`, second colour `#333333` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Helvetica Neue", Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffd541` with `#000000` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#ffd541` with `#000000` labels, page `#121212`, text `#f5f5f5`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
