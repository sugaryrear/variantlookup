import { copyFile, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");
const requiredFiles = [
  "index.html",
  "favicon.ico",
  "assets/public-ui.css",
  "assets/lookup.css",
  "assets/genotype.js",
  "scripts/variant-knowledge.js",
  "scripts/study-variant-catalog.js",
  "scripts/study-variant-knowledge.js",
  "scripts/variant-lookup.js",
];

for (const file of requiredFiles) await readFile(path.join(root, file));

const page = await readFile(path.join(root, "index.html"), "utf8");
if (page.includes("public-script.php") || page.includes("<?php") || page.includes("lookup.php")) {
  throw new Error("The static entry page contains a PHP endpoint or PHP-only page reference.");
}
for (const file of requiredFiles.filter(file => file !== "index.html")) {
  const url = `./${file}`;
  if (!page.includes(url)) throw new Error(`The static entry page does not reference ${file}.`);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of requiredFiles) {
  const source = path.join(root, file);
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(source, destination);
}
console.log("Built static variant lookup in dist/.");
