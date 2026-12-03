# StraightShip theme

Theme `carrier_straightship` for Open Parcels: the look of StraightShip's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.straightship.com/new/ taken on 2026-12-03 (`shots/straightship.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#73b36e`, second colour `#464747` (glow and reached map route), page background `#f5f5f7`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#73b36e` with `#1a1a1a` labels, page `#f5f5f7`, text `#000000`.
- Dark: accent `#73b36e` with `#111111` labels, page `#151616`, text `#f5f5f7`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
