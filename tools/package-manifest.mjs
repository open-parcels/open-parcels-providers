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

// Deploy 1 lists the themes; the providers join once their releases carry built bundles.
const items = (repo.themes ?? []).map(({ id, folder }) => ({
  kind: "theme",
  id,
  folder,
  files: files(folder),
}));
const manifest = { schema: 1, package: "official", name: "Open Parcels official", version, items };
writeFileSync("open-parcels-package.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`open-parcels-package.json: ${items.length} items, version ${version}`);
