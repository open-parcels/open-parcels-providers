# Swiss Post theme

Theme `carrier_swiss_post` for Open Parcels: the look of Swiss Post's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.post.ch/de taken on 2026-12-03 (`shots/swiss_post.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffcc00`, second colour `#ff0000` (glow and reached map route), page background `#ffffff`.
- Corners: `3px` radius, after the site's buttons and cards.
- Font: system stack `"Swiss Post Sans", system-ui, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcc00` with `#000000` labels, page `#ffffff`, text `#000000`.
- Dark: accent `#ffcc00` with `#000000` labels, page `#141414`, text `#faf9f8`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
