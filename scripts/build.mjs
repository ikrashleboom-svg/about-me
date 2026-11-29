// Validates the static site and copies it to dist/.
// No dependencies: runs on plain Node >= 18.
import { readFileSync, existsSync, rmSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "dist");
const errors = [];
const fail = (msg) => errors.push(msg);

const html = readFileSync(join(root, "index.html"), "utf8");

// 1. Translations: every language has the same non-empty keys.
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, "i18n.js"), "utf8"), sandbox);
const dict = sandbox.window.I18N;
if (!dict || typeof dict !== "object") {
  fail("i18n.js must define window.I18N");
} else {
  const langs = Object.keys(dict);
  for (const required of ["ru", "en"]) {
    if (!langs.includes(required)) fail(`i18n.js: missing language "${required}"`);
  }
  const allKeys = new Set(langs.flatMap((l) => Object.keys(dict[l])));
  for (const lang of langs) {
    for (const key of allKeys) {
      const value = dict[lang][key];
      if (typeof value !== "string" || !value.trim()) fail(`i18n.js: "${key}" is missing or empty in "${lang}"`);
    }
  }

  // 2. Every key used in the markup exists in the dictionary.
  const used = [
    ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap((m) =>
      m[1].split(";").map((pair) => (pair.split(":")[1] || "").trim())
    ),
  ];
  for (const key of new Set(used)) {
    if (!allKeys.has(key)) fail(`index.html uses unknown translation key "${key}"`);
  }
}

// 3. Markup sanity: alt text, unique ids, valid in-page references.
for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
  if (!/\balt="/.test(tag)) fail(`<img> without alt: ${tag}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const idSet = new Set(ids);
for (const id of idSet) {
  if (ids.filter((x) => x === id).length > 1) fail(`duplicate id "${id}"`);
}
for (const [, target] of html.matchAll(/href="#([^"]*)"/g)) {
  if (!target) fail('empty link href="#"');
  else if (!idSet.has(target)) fail(`link to missing anchor "#${target}"`);
}
for (const [, refs] of html.matchAll(/aria-(?:labelledby|describedby)="([^"]+)"/g)) {
  for (const ref of refs.split(/\s+/)) if (!idSet.has(ref)) fail(`aria reference to missing id "${ref}"`);
}
if (!/<html[^>]*\blang="/.test(html)) fail("<html> has no lang attribute");

// 4. Local assets referenced by the page exist.
const assets = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((u) => !/^(?:[a-z]+:|#|\/\/)/i.test(u));
for (const asset of assets) {
  if (!existsSync(join(root, asset))) fail(`missing local file "${asset}"`);
}

if (errors.length) {
  console.error(`Build failed with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

// 5. Copy the site to dist/.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
const files = ["index.html", ...new Set(assets)];
for (const file of files) {
  mkdirSync(dirname(join(outDir, file)), { recursive: true });
  copyFileSync(join(root, file), join(outDir, file));
}
console.log(`Build OK: ${files.length} files written to dist/ (${files.join(", ")})`);
