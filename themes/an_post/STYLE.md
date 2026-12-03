# An Post: style brief

Looked at https://www.anpost.com/ in LibreWolf (desktop, 1600×900 viewport) on 2026-12-02; screenshot `shots/an_post.png` outside this folder, colours and type from the page's computed styles.

## 1. Overall impression

Light with strong green framing: a dark green utility bar and a bright green main header, a dark seasonal photo hero (Christmas stamps) with white bold headline and a lime-green button, then a white tracking card overlapping the hero. Trustworthy national-post feel, moderately busy, very clear.

## 2. Colour roles

- Brand/primary: An Post green: header `#00a76a` (~39% of the hero area incl. header), dark utility/hero green `#006150`, action green `#008755` (Track Post and app buttons, footer).
- Secondary: lime `#94eb5a` ("Buy now" button on the hero).
- Backgrounds: white `#ffffff` cards and page, grey section `#f3f3f3`.
- Text: headings `#1b1e1c`, body `#3d4543`, links dark green `#006150` underlined ("advanced tracking").
- Borders: inputs and secondary buttons `#d9d9d6` / `#a7a8a9`.

## 3. Typography

- Family: AnPostSans (own, Regular/Bold) with Poppins for widgets; substitute `Poppins, "Segoe UI", system-ui, sans-serif`.
- H1 48px weight 700, line 56px; H3 30px weight 700; widget heading 22px weight 900; nav 15–16px.
- Main nav weight 700 white; sentence case everywhere.

## 4. Shape and spacing

- Buttons and inputs 5px radius; tracking card ~4px with a 1px light border; secondary buttons outlined 1px.
- Header 142px in two bars, flat, no shadow.
- Content width ~1170px; balanced whitespace.

## 5. Components

- Utility bar: Personal / Business / Money tabs (active underlined), service links, basket, account, search, language.
- Main header: logo left, bold white nav right.
- Buttons: filled green `#008755` with white label (Track Post, Download iOS App); outline white with dark text (Download Android App); lime filled with dark label (Buy now).
- Tracking widget: white card, line envelope icon, "Track" heading, input, green button.

## 6. Imagery and icons

Seasonal illustration/photography in the hero; green line icons (envelope). Large brand-colour blocks: the two green header bars and green footer.

## 7. Theme mapping

- `accent` = action green `#008755` with white labels (4.6:1).
- `bg`/panels white, `text` `#1b1e1c`, `text-soft` `#3d4543`, `focus` the dark green `#006150`.
- Second colour: lime `#94eb5a` for the glow and the reached map route.
- Dark variant: very dark green page `#00221c`, panels `#003a30` from the utility green.
- Radius 5px from buttons and inputs. Draft accent `#18794e` was close; now the site's exact green.

Resulting values (all pass the theme loader's checks: text, text-soft and muted at least 4.5:1 on
the page, solid panel and translucent panel; labels on accent and accent-hover at least 4.5:1;
focus ring at least 3:1):

| Variant | bg | panel-solid | text | muted | accent / label | focus |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| light | `#ffffff` | `#ffffff` | `#1b1e1c` (16.8:1) | `#757675` (4.6:1) | `#008755` / `#ffffff` (4.6:1) | `#006150` (7.4:1) |
| dark | `#00221c` | `#003a30` | `#f3f6f5` (15.5:1) | `#9caaa7` (5.3:1) | `#008755` / `#ffffff` (4.6:1) | `#00ce82` (6.2:1) |

Changed from the draft: light `bg` `#edf0ef` → `#ffffff`; light `accent` `#18794e` → `#008755`; light `text` `#11221b` → `#1b1e1c`; dark `bg` `#0d1c15` → `#00221c`; dark `accent` `#18794e` → `#008755`; `font` `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` → `"AnPost Sans", Poppins, "Segoe UI", system-ui, sans-serif`; `radius` `2px` → `5px`.
No brand colour had to be shifted for contrast.

Still to judge by eye: lime glow on white; the very green dark variant.
