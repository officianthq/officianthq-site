// Real link checker: builds the actual set of valid routes (mirroring astro's routing,
// not just "does a slug exist somewhere"), then verifies every internal markdown link in
// every article resolves to one of them. This replaces the earlier flawed version, which
// only checked slug-name membership and missed the /blog/ prefix entirely.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = path.join(__dirname, "..", "src/content/blog");

const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));

const validRoutes = new Set([
  "/", "/blog", "/about", "/contact", "/privacy", "/terms",
  "/legal-ordination", "/scripts-wording", "/ceremony-planning", "/nerves-delivery", "/vows-readings", "/cards-stationery",
  "/products/ceremony-script-bundle", "/products/officiant-checklist-kit", "/products/complete-officiant-bundle",
]);
for (const f of files) validRoutes.add(`/blog/${f.replace(/\.md$/, "")}`);

let broken = [];
for (const f of files) {
  const content = fs.readFileSync(path.join(BLOG_DIR, f), "utf-8");
  const links = [...content.matchAll(/\]\((\/[a-z0-9\-\/]*)\)/g)].map((m) => m[1]);
  for (const l of links) {
    if (!validRoutes.has(l)) broken.push(`${f} -> ${l}`);
  }
}

console.log(`Checked ${files.length} articles against ${validRoutes.size} valid routes.`);
console.log(`Broken links: ${broken.length}`);
broken.forEach((b) => console.log(" -", b));
