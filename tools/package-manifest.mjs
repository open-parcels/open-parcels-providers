// Writes open-parcels-package.json: every item of this package with the SHA-256 of each of its
// files (notes, tests and fixtures left out). The server installs an item of the package only when
// every file it takes matches, and only after checking the manifest's SSH signature
// (tools/sign-package). Usage: node tools/package-manifest.mjs <X.Y.Z>
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) throw new Error("usage: package-manifest.mjs <X.Y.Z>");
const repo = JSON.parse(readFileSync("open-parcels-repo.json", "utf8"));

function files(folder) {
  const out = {};
  const walk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const file = path.join(dir, name);
      const rel = path.relative(folder, file).split(path.sep).join("/");
      if (statSync(file).isDirectory()) {
        if (!["test", "fixtures"].includes(rel)) walk(file);
      } else if (!name.endsWith(".md")) {
        out[rel] = createHash("sha256").update(readFileSync(file)).digest("hex");
      }
    }
  };
  walk(folder);
  return out;
}

/**
 * What a provider installs: its manifest, its bundle (tools/build-bundles.mjs) and its
 * translations; never its sources, tests or fixtures. A declarative provider has no code: its
 * manifest and its email rules (email-rules.json), which the server runs itself.
 */
function providerFiles(folder, kind) {
  const all = files(folder);
  const code = kind === "declarative" ? "email-rules.json" : "provider.mjs";
  const runtime = (name) =>
    name === "open-parcels-provider.json" || name === code || /^i18n\/[a-z]{2}\.json$/.test(name);
  if (all[code] === undefined) throw new Error(`${folder} has no ${code}`);
  if (kind === "declarative" && all["provider.mjs"] !== undefined) {
    throw new Error(`${folder} is declarative but has a provider.mjs`);
  }
  return Object.fromEntries(Object.entries(all).filter(([name]) => runtime(name)));
}

const items = [
  ...repo.providers.map(({ id, kind, folder }) => ({ kind: "provider", id, folder, files: providerFiles(folder, kind) })),
  ...(repo.themes ?? []).map(({ id, folder }) => ({ kind: "theme", id, folder, files: files(folder) })),
];
const manifest = { schema: 1, package: "official", name: "Open Parcels official", version, items };
writeFileSync("open-parcels-package.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`open-parcels-package.json: ${items.length} items, version ${version}`);
