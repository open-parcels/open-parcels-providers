# Posti theme

Theme `carrier_posti` for Open Parcels: the look of Posti's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.posti.fi/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.posti.fi/ taken 2026-12-02; kept outside the repository.
- What was taken from it: white page, orange pill buttons, black pill toggles, bold headings.
- Brand colours used: accent `#e87500`, second colour `#2a2b2d` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#e87500` with `#221a11` labels, page `#fefbf7`, text `#221a11`.
- Dark: accent `#e87500` with `#000000` labels, page `#1c140d`, text `#f6f5f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
