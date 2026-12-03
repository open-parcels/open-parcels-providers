# Ukrposhta theme

Theme `carrier_ukrposhta` for Open Parcels: the look of Ukrposhta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.ukrposhta.ua/ua taken on 2026-12-03 (`shots/ukrposhta.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ffbe0c`, second colour `#0e2f4b` (glow and reached map route), page background `#ffffff`.
- Corners: `10px` radius, after the site's buttons and cards.
- Font: system stack `Rubik, "Segoe UI", "Open Sans", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffbe0c` with `#0e2f4b` labels, page `#ffffff`, text `#0e2f4b`.
- Dark: accent `#ffbe0c` with `#0e2f4b` labels, page `#0a1622`, text `#f8fafb`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
