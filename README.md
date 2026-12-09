# open-parcels-providers

The official providers of [open-parcels](https://github.com/open-parcels/open-parcels), the
self-hosted parcel and order tracking server: one folder per provider, listed by the repo manifest
[`open-parcels-repo.json`](open-parcels-repo.json).

Every open-parcels image ships a pinned release of this repository as its starter copy: on the
first start its providers and themes are installed into the data folder (no network needed) and
from then on update from this repository's signed releases, so the Home Assistant app and offline
installs have every official carrier without installing anything.

## Layout

| Path | What |
|---|---|
| `open-parcels-repo.json` | The repo manifest (format 1): every provider (`id`, `kind`, `folder`), themes and consumers |
| `providers/<id>/` | One provider: `open-parcels-provider.json` (what it is, every host it may reach), its code and email rules |
| `providers/<id>/provider.mjs` | Its bundle, built by `tools/build-bundles.mjs`: what the server installs and runs |
| `providers/<id>/email-rules.json` | A declarative provider's email rules (no code, no bundle): the server runs them itself for the emails of its sender domains |
| `providers/<id>/i18n/<lang>.json` | Its own texts in the server's languages, keyed by the English text |
| `providers/<id>/test/` | Its tests, run by the server's test suite against recorded, made-up answers |
| `providers/<id>/fixtures/` | Made-up fixtures (`fixtures/email/*.eml`); never real tracking numbers, names or addresses |

## Declarative providers

A shop whose only job is reading its order, shipping and return emails is a **declarative**
provider (`kind: "declarative"` in the repo manifest): `open-parcels-provider.json` with no
connections, no hosts and no permissions but `email.from_domains`, and `email-rules.json` in the
format of the rules' `schema/mail-rule.schema.json`, each rule with its test vectors against
`fixtures/email/`. No code and no bundle: the server runs the rules itself, never in a sandbox
(servers after 2.0.1-dev.20261209). The signed package lists its manifest and its rules. Older
servers do not install it (they look for a bundle) and keep reading those shops' emails with the
rules they vendor. AliExpress, BerryBase, boykisser.gg, Eneba, Fanatical, GAMIVO, GOG.com, Humble
Bundle, Instant Gaming, JLCPCB, MediaMarkt, Mindfactory, Netto Online, OTTO, PayPal, reichelt,
Steam, Temu and Zalando are declarative.

## Versions

One version for the whole repository: every change to `main` is released as a tag `vX.Y.Z`
with the release tarball attached. A provider's manifest carries no version of its own. The
server pins one release (version and SHA-256) and vendors its tarball.

## Developing a provider

Providers are built and tested by the server for now (the provider SDK package comes later, see
the server's `docs/official-providers-repo.md`). Clone both repositories side by side, then in the
server checkout:

```sh
OPENPARCELS_PROVIDERS_DIR=../open-parcels-providers npm run providers   # lay out this checkout
npm run gate                                                           # format, lint, types, tests
```

See [`AGENT.md`](AGENT.md) for the rules.

## Licence

Public domain ([The Unlicense](LICENSE)), like the server.
