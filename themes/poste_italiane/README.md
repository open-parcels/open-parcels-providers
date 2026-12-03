# Poste Italiane theme

Theme `carrier_poste_italiane` for Open Parcels: the look of Poste Italiane's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.poste.it/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.poste.it/ taken 2026-12-02; kept outside the repository.
- What was taken from it: yellow bar, deep blue hero, blue pill buttons.
- Brand colours used: accent `#0047bb`, second colour `#eedc00` (glow and reached map route), page background `#ffffff`.
- Corners: `24px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#0047bb` with `#ffffff` labels, page `#f7f9fd`, text `#111722`.
- Dark: accent `#0047bb` with `#ffffff` labels, page `#0d131c`, text `#f3f4f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
