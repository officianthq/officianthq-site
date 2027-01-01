// One-time fix: every internal article cross-link written this session was missing the
// /blog/ prefix that blog/[slug].astro actually routes under (e.g. "/elopement-ceremony-
// script-for-two-people" instead of "/blog/elopement-ceremony-script-for-two-people"),
// so ~222 internal links across 75 articles were silently 404ing on the live site. The
// earlier "broken link" checker only verified the slug existed as a filename, never that
// the URL path was actually correct — so it never caught this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = path.join(__dirname, "..", "src/content/blog");

const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
const slugs = new Set(files.map((f) => f.replace(/\.md$/, "")));
const rootPaths = new Set([
  "blog", "legal-ordination", "scripts-wording", "ceremony-planning", "nerves-delivery", "vows-readings", "cards-stationery",
  "about", "contact", "privacy", "terms",
]);

let totalFixed = 0;
let filesFixed = 0;

for (const file of files) {
  const full = path.join(BLOG_DIR, file);
  const content = fs.readFileSync(full, "utf-8");
  let fixedInFile = 0;

  const newContent = content.replace(/\]\(\/([a-z0-9\-]+)\)/g, (match, slug) => {
    if (slugs.has(slug) && !rootPaths.has(slug)) {
      fixedInFile++;
      return `](/blog/${slug})`;
    }
    return match;
  });

  if (fixedInFile > 0) {
    fs.writeFileSync(full, newContent);
    totalFixed += fixedInFile;
    filesFixed++;
  }
}

console.log(`Fixed ${totalFixed} links across ${filesFixed} files.`);
