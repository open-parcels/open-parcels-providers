# Pošta Slovenije theme

Theme `carrier_posta_slovenije` for Open Parcels: the look of Pošta Slovenije's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.posta.si/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.posta.si/ taken 2026-12-02; kept outside the repository.
- What was taken from it: yellow header, black bar, yellow buttons, square corners.
- Brand colours used: accent `#ffcc00`, second colour `#1a1a1a` (glow and reached map route), page background `#ffffff`.
- Corners: `0px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#ffcc00` with `#221f11` labels, page `#fffdf7`, text `#221f11`.
- Dark: accent `#ffcc00` with `#000000` labels, page `#1c190d`, text `#f6f6f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
