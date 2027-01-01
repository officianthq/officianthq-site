# Officiant HQ

Static Astro site for officianthq.space — wedding ceremony scripts and guides for first-time officiants, monetized via 3 Gumroad digital products.

## Local development

```
npm install
npm run dev
```

## Deploying

1. Push this repo to GitHub.
2. Import the repo into Vercel (framework preset: Astro). No environment variables or database needed.
3. Point your `.space` domain at the Vercel project (Vercel → Settings → Domains).

## Publishing the Gumroad products

See `products-src/GUMROAD-SETUP-GUIDE.md` for step-by-step instructions, then update the three URLs in `src/config.ts` with your real Gumroad product links.

## Content pipeline

- All articles live in `src/content/blog/*.md`. A post is "published" once its `pubDate` has arrived — future-dated posts are excluded from the build automatically (see `src/utils.ts`).
- `content-plan/keyword-map.csv` has the full 150-keyword plan: which are published, which are scheduled, and which silo/product each maps to.
- To publish scheduled posts automatically without manual redeploys, set up a Vercel Deploy Hook (Project Settings → Git → Deploy Hooks) and add its URL as a GitHub secret named `VERCEL_DEPLOY_HOOK_URL`. The workflow in `.github/workflows/daily-redeploy.yml` triggers a rebuild once a day, which "publishes" any post whose date has arrived.
- To write more scheduled articles, follow the pattern of any existing file in `src/content/blog/` — frontmatter needs `title`, `description`, `pubDate` (future date = scheduled), `category` (one of `scripts-wording`, `legal-ordination`, `ceremony-planning`, `nerves-delivery`, `vows-readings`, `cards-stationery`), and `product` (`scripts`, `checklist`, or `bundle`) to determine which CTA shows.

## SEO

Sitemap and robots.txt are generated automatically on build (`@astrojs/sitemap`). After deploying, submit the sitemap (`https://officianthq.space/sitemap-index.xml`) to Google Search Console.
