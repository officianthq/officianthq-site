import { getCollection, type CollectionEntry } from "astro:content";

// Posts whose pubDate has arrived. Future-dated drafts stay out of the build;
// a daily redeploy (GitHub Actions cron -> Vercel deploy hook) publishes them.
export async function getPublishedPosts(): Promise<CollectionEntry<"blog">[]> {
  const now = new Date();
  const posts = await getCollection("blog", (p) => p.data.pubDate <= now);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "America/New_York" });
}
