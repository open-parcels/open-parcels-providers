# Trunkrs theme

Theme `carrier_trunkrs` for Open Parcels: the look of Trunkrs's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://trunkrs.nl/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://trunkrs.nl/ taken 2026-12-02; kept outside the repository.
- What was taken from it: dark purple headings and button, bright green button, purple photo frame.
- Brand colours used: accent `#2ee07e`, second colour `#220c4a` (glow and reached map route), page background `#ffffff`.
- Corners: `6px` radius, after the site's buttons and cards.
- Font: system stack `"Montserrat", "Poppins", "Segoe UI", system-ui, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#2ee07e` with `#112219` labels, page `#f9fefb`, text `#112219`.
- Dark: accent `#2ee07e` with `#000000` labels, page `#0d1c14`, text `#f3f6f5`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
