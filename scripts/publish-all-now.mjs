// One-time fix: publishes every still-scheduled article immediately (staggered by
// 1 minute each, all already in the past) so the next deploy makes them all live at
// once. Run when you want to stop waiting on the drip schedule — e.g. because
// already-published articles link to still-scheduled ones and those links 404 until
// the target goes live. Already-published articles are left untouched.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = path.join(__dirname, "..", "src/content/blog");
const now = new Date();

const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));

const parsed = files.map((file) => {
  const full = path.join(BLOG_DIR, file);
  const content = fs.readFileSync(full, "utf-8");
  const dateMatch = content.match(/pubDate:\s*(\S+)/);
  const pubDate = dateMatch ? new Date(dateMatch[1]) : null;
  return { file, full, content, pubDate };
});

const alreadyPublished = parsed.filter((p) => p.pubDate && p.pubDate <= now);
const future = parsed
  .filter((p) => !p.pubDate || p.pubDate > now)
  .sort((a, b) => (a.pubDate?.getTime() || 0) - (b.pubDate?.getTime() || 0));

console.log(`Already published (left untouched): ${alreadyPublished.length}`);
console.log(`Publishing immediately (1-minute stagger, all in the past): ${future.length}`);

let cursor = new Date(now.getTime() - future.length * 60 * 1000);
for (const item of future) {
  const iso = cursor.toISOString();
  const newContent = item.content.replace(/pubDate:\s*\S+/, `pubDate: ${iso}`);
  fs.writeFileSync(item.full, newContent);
  cursor = new Date(cursor.getTime() + 60 * 1000);
}

console.log("Done. All articles now have a pubDate in the past.");
