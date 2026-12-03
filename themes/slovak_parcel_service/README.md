# SPS theme

Theme `carrier_slovak_parcel_service` for Open Parcels: the look of SPS's website, light and dark. No logos, images or bundled fonts.

## Sources

- Based on a LibreWolf screenshot of https://www.sps-sro.sk/en taken on 2026-12-03 (`shots/slovak_parcel_service.png`, kept outside this folder).
- Full style brief: [STYLE.md](STYLE.md).
- Brand colours used: accent `#f58220`, second colour `#43515a` (glow and reached map route), page background `#f8f9fa`.
- Corners: `12px` radius, after the site's buttons and cards.
- Font: system stack `PostSans, Montserrat, "Segoe UI", Arial, sans-serif`; the site's own font is not bundled (licence does not clearly allow redistribution, or it is already a common system font).

## Derived values

- Light: accent `#f58220` with `#212121` labels, page `#f8f9fa`, text `#212121`.
- Dark: accent `#f58220` with `#111111` labels, page `#14181b`, text `#f8f9fa`.
- Text, muted, link, status and focus colours were shifted in lightness only as far as the server's WCAG AA contrast check requires.
