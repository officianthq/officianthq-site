// Build-time image fetcher — queries Pexels for a relevant, UNIQUE photo per article/product
// and caches results to src/data/images.json so we don't re-fetch (and don't hit rate limits)
// on every build. Guarantees no two cache entries share the same photo (bad for SEO/UX —
// duplicate images across pages read as templated, low-effort content).
// Run manually with `node scripts/fetch-images.mjs` whenever new content is added, then
// commit the updated cache file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const BLOG_DIR = path.join(ROOT, "src/content/blog");
const CACHE_PATH = path.join(ROOT, "src/data/images.json");

const PEXELS_KEY = process.env.PEXELS_API_KEY;
if (!PEXELS_KEY) {
  console.error("Missing PEXELS_API_KEY environment variable.");
  process.exit(1);
}

const STATIC_QUERIES = {
  home: "wedding ceremony outdoor guests",
  "ceremony-script-bundle": "wedding vows notebook writing",
  "officiant-checklist-kit": "planner checklist desk",
  "complete-officiant-bundle": "wedding rings invitation flatlay",
};

// Varied, visually distinct search terms so a batch of similar articles (e.g. every
// state legal guide) doesn't all collapse onto the same top Pexels result.
const STATE_QUERY_VARIANTS = [
  "wedding rings courthouse steps",
  "wedding officiant reading vows outdoor",
  "wedding couple signing marriage license",
  "wedding ceremony aisle chairs",
  "wedding rings on documents",
  "bride groom hands rings closeup",
  "wedding arch outdoor ceremony",
  "wedding officiant couple altar",
  "marriage certificate pen rings",
  "wedding ceremony guests standing",
  "wedding vows book flowers",
  "bride groom exchanging rings",
  "wedding ceremony sunset outdoor",
  "wedding officiant speaking couple",
  "wedding rings bouquet table",
  "courthouse wedding couple",
  "wedding ceremony garden venue",
  "wedding officiant book script",
  "wedding couple walking aisle",
  "wedding rings vintage table",
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash);
}

function slugToQuery(slug, frontmatterTitle) {
  const stateMatch = slug.match(/^can-a-friend-officiate-a-wedding-in-(.+)$/);
  if (stateMatch) {
    // Rotate through visually distinct queries so every state guide doesn't fetch the same photo.
    return STATE_QUERY_VARIANTS[hashString(slug) % STATE_QUERY_VARIANTS.length];
  }
  const cleaned = (frontmatterTitle || slug.replace(/-/g, " "))
    .replace(/[?:]/g, "")
    .split(" ")
    .slice(0, 6)
    .join(" ");
  return `wedding ${cleaned}`;
}

function parseFrontmatterTitle(content) {
  const m = content.match(/title:\s*"(.*?)"/);
  return m ? m[1] : null;
}

async function searchPexels(query, excludeIds) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=15&orientation=landscape`;
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
  if (!res.ok) {
    console.warn(`Pexels search failed for "${query}": ${res.status}`);
    return null;
  }
  const data = await res.json();
  const photo = (data.photos || []).find((p) => !excludeIds.has(p.id));
  if (!photo) return null;
  return {
    id: photo.id,
    url: photo.src.large,
    width: photo.width,
    height: photo.height,
    alt: photo.alt || query,
    photographer: photo.photographer,
    photographerUrl: photo.photographer_url,
    pexelsUrl: photo.url,
  };
}

async function main() {
  let cache = {};
  if (fs.existsSync(CACHE_PATH)) {
    cache = JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8"));
  }

  // Track which photo IDs are already in use so every fetch stays unique.
  const usedIds = new Set(Object.values(cache).map((v) => v.id).filter(Boolean));

  const entries = [];
  for (const [key, query] of Object.entries(STATIC_QUERIES)) {
    if (!cache[key]) entries.push([key, query]);
  }

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    if (cache[slug]) continue;
    const content = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const title = parseFrontmatterTitle(content);
    entries.push([slug, slugToQuery(slug, title)]);
  }

  console.log(`Fetching ${entries.length} new unique image(s) from Pexels...`);
  for (const [key, query] of entries) {
    const result = await searchPexels(query, usedIds);
    if (result) {
      cache[key] = result;
      usedIds.add(result.id);
      console.log(`  ✓ ${key} -> "${query}" (id ${result.id})`);
    } else {
      console.log(`  ✗ ${key} -> "${query}" (no unique result)`);
    }
    await new Promise((r) => setTimeout(r, 300));
  }

  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
  console.log(`Saved ${Object.keys(cache).length} total image(s) to ${path.relative(ROOT, CACHE_PATH)}`);
}

main();
