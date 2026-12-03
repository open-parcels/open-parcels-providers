# UniUni theme

Theme `carrier_uniuni` for Open Parcels: the look of UniUni's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.uniuni.com/ taken on 2026-12-03 (`shots/uniuni.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#ff8f1c`, second colour `#101820` (glow and reached map route), page background `#ffffff`.
- Corners: `10px` radius, after the site's buttons and cards.
- Font: system stack `Poppins, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ff8f1c` with `#101820` labels, page `#ffffff`, text `#101820`.
- Dark: accent `#ff8f1c` with `#101820` labels, page `#0e1318`, text `#eff4f7`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
