# UniUni theme

Theme `carrier_uniuni` for Open Parcels: the look of UniUni's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.uniuni.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.uniuni.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: white page, orange headings and buttons, dark logo.
- Brand colours used: accent `#ff8f1c`, second colour `#101820` (glow and reached map route), page background `#ffffff`.
- Corners: `8px` radius, after the site's buttons and cards.
- Font: system stack `"Poppins", "Nunito", "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ff8f1c` with `#221a11` labels, page `#fffcf8`, text `#221a11`.
- Dark: accent `#ff8f1c` with `#000000` labels, page `#1c140d`, text `#f6f5f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
