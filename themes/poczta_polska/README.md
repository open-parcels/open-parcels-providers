# Poczta Polska theme

Theme `carrier_poczta_polska` for Open Parcels: the look of Poczta Polska's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.poczta-polska.pl/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.poczta-polska.pl/ taken 2026-12-02; kept outside the repository.
- What was taken from it: red header, red pill buttons, grey panels, bold headings.
- Brand colours used: accent `#d4141f`, second colour `#ffcc00` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d4141f` with `#ffffff` labels, page `#fef8f8`, text `#221112`.
- Dark: accent `#d4141f` with `#ffffff` labels, page `#1c0d0e`, text `#f6f3f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
