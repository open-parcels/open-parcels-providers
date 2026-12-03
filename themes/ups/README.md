# UPS theme

Theme `carrier_ups` for Open Parcels: the look of UPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.ups.com/us/en/home taken on 2026-12-03 (`shots/ups.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffc400`, second colour `#351c15` (glow and reached map route), page background `#ffffff`.
- Corners: `16px` radius, after the site's buttons and cards.
- Font: system stack `Roboto, Tahoma, Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffc400` with `#121212` labels, page `#ffffff`, text `#121212`.
- Dark: accent `#ffc400` with `#121212` labels, page `#1a1210`, text `#f2f1ef`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
