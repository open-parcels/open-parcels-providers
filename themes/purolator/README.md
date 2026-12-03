# Purolator theme

Theme `carrier_purolator` for Open Parcels: the look of Purolator's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.purolator.com/en taken on 2026-12-03 (`shots/purolator.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#001996`, second colour `#ee3124` (glow and reached map route), page background `#ffffff`.
- Corners: `4px` radius, after the site's buttons and cards.
- Font: system stack `"Open Sans", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#001996` with `#ffffff` labels, page `#ffffff`, text `#212529`.
- Dark: accent `#3550d6` with `#ffffff` labels, page `#0a0f24`, text `#f8f9fa`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
