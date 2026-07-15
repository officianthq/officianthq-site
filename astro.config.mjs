import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://officianthq.space",
  integrations: [sitemap()],
  trailingSlash: "never",
  output: "static",
  adapter: vercel(),
});
