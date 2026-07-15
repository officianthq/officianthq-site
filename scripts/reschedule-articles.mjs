// One-time (repeatable) fix: reassigns pubDate for every article that hasn't published yet
// so future articles publish one every 4 hours, in the order they were originally scheduled.
// Already-published (pubDate in the past) articles are left untouched.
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
console.log(`Rescheduling on a 4-hour cadence: ${future.length}`);

let cursor = new Date(now.getTime() + 4 * 60 * 60 * 1000);
for (const item of future) {
  const iso = cursor.toISOString();
  const newContent = item.content.replace(
    /pubDate:\s*\S+/,
    `pubDate: ${iso}`
  );
  fs.writeFileSync(item.full, newContent);
  cursor = new Date(cursor.getTime() + 4 * 60 * 60 * 1000);
}

console.log("Done. Last scheduled slot:", cursor.toISOString());
