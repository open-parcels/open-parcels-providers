# Slovenská pošta theme

Theme `carrier_slovenska_posta` for Open Parcels: the look of Slovenská pošta's website, light and dark. No logos, images or bundled fonts.

## Sources

- Site: https://www.posta.sk/ (homepage HTML fetched once on 2026-12-02).
- Desktop screenshot (1366x900, headless Chromium) of https://www.posta.sk/ taken 2026-12-02; kept outside the repository.
- What was taken from it: yellow header and big rounded yellow card, navy buttons.
- Brand colours used: accent `#f9bb00`, second colour `#1f3c88` (glow and reached map route), page background `#ffffff`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#f9bb00` with `#221e11` labels, page `#fffdf7`, text `#221e11`.
- Dark: accent `#f9bb00` with `#000000` labels, page `#1c180d`, text `#f6f6f3`.
- Text, muted, link and status colours were shifted in lightness only as far as the WCAG AA checks of the theme loader require.
