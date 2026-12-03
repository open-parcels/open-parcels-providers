# StraightShip theme

Theme `carrier_straightship` for Open Parcels: the look of StraightShip's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.straightship.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.straightship.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: green logo and buttons, dark grey nav, grey page.
- Brand colours used: accent `#2f9e44`, second colour `#3a3a3a` (glow and reached map route), page background `#f2f2f2`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#2f9e44` with `#112214` labels, page `#ecefed`, text `#112214`.
- Dark: accent `#2f9e44` with `#000000` labels, page `#0d1c10`, text `#f3f6f4`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
