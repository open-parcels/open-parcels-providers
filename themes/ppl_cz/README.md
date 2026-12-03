# PPL theme

Theme `carrier_ppl_cz` for Open Parcels: the look of PPL's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.ppl.cz/ (homepage HTML fetched once on 2026-12-02).
- No usable screenshot of https://www.ppl.cz/ on 2026-12-02 (headless browser crashed on the page); colours come from the sources below.
- What was taken from it: no screenshot; red #d40511, navy #02213f and yellow from the homepage HTML.
- Brand colours used: accent `#d40511`, second colour `#02213f` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#d40511` with `#ffffff` labels, page `#fef8f8`, text `#221112`.
- Dark: accent `#d40511` with `#ffffff` labels, page `#1c0d0e`, text `#f6f3f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
