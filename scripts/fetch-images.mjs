// Build-time image fetcher — queries Pexels for a relevant photo per article/product
// and caches results to src/data/images.json so we don't re-fetch (and don't hit
// rate limits) on every build. Run manually with `node scripts/fetch-images.mjs`
// whenever new content is added, then commit the updated cache file.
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

// Manual, curated queries for product/static pages (better hit rate than raw slugs).
const STATIC_QUERIES = {
  home: "wedding ceremony outdoor",
  "ceremony-script-bundle": "wedding vows book",
  "officiant-checklist-kit": "planner checklist wedding",
  "complete-officiant-bundle": "wedding rings ceremony",
};

function slugToQuery(slug, frontmatterTitle) {
  // Prefer a short, image-friendly phrase over the full SEO title.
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

async function searchPexels(query) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`;
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } });
  if (!res.ok) {
    console.warn(`Pexels search failed for "${query}": ${res.status}`);
    return null;
  }
  const data = await res.json();
  const photo = data.photos?.[0];
  if (!photo) return null;
  return {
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

  console.log(`Fetching ${entries.length} new image(s) from Pexels...`);
  for (const [key, query] of entries) {
    const result = await searchPexels(query);
    if (result) {
      cache[key] = result;
      console.log(`  ✓ ${key} -> "${query}"`);
    } else {
      console.log(`  ✗ ${key} -> "${query}" (no result)`);
    }
    // Be polite to the API — Pexels free tier is 200 req/hour.
    await new Promise((r) => setTimeout(r, 300));
  }

  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
  console.log(`Saved ${Object.keys(cache).length} total image(s) to ${path.relative(ROOT, CACHE_PATH)}`);
}

main();
