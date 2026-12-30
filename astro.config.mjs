import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { readdirSync, readFileSync } from "node:fs";

// Honest lastmod per article from frontmatter updatedDate (fallback pubDate).
const lastmod = {};
for (const f of readdirSync("./src/content/blog")) {
  if (!f.endsWith(".md")) continue;
  const text = readFileSync(`./src/content/blog/${f}`, "utf8");
  const m = text.match(/^updatedDate:\s*["']?(\d{4}-\d{2}-\d{2})/m) || text.match(/^pubDate:\s*["']?(\d{4}-\d{2}-\d{2})/m);
  if (m) lastmod[`https://officianthq.space/blog/${f.replace(/\.md$/, "")}`] = new Date(m[1]).toISOString();
}
export default defineConfig({
  site: "https://officianthq.space",
  integrations: [sitemap({
    filter: (page) => !page.includes("/admin"),
    serialize(item) { if (lastmod[item.url]) item.lastmod = lastmod[item.url]; return item; },
  })],
  trailingSlash: "never",
  output: "static",
  adapter: vercel(),
});
