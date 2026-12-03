# PostNord theme

Theme `carrier_postnord` for Open Parcels: the look of PostNord's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.postnord.com/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.postnord.com/ taken 2026-12-02; kept outside the repository.
- What was taken from it: navy header, light blue logo, dark blue pill buttons.
- Brand colours used: accent `#005d92`, second colour `#00a0d6` (glow and reached map route), page background `#ffffff`.
- Corners: `20px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#005d92` with `#ffffff` labels, page `#f7fafc`, text `#111c22`.
- Dark: accent `#005d92` with `#ffffff` labels, page `#0d161c`, text `#f3f5f6`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
