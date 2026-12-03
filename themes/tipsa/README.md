# TIPSA theme

Theme `carrier_tipsa` for Open Parcels: the look of TIPSA's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.tip-sa.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.tip-sa.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: navy top bar, orange logo brackets, white page.
- Brand colours used: accent `#e2501d`, second colour `#0f2a6b` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e2501d` with `#221511` labels, page `#fefaf8`, text `#221511`.
- Dark: accent `#e2501d` with `#000000` labels, page `#1c110d`, text `#f6f4f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
