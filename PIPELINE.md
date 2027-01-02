# Officiant HQ — Status & Pipeline

## Live now ✅
- Site: https://officianthq.space — live, clean URLs working
- GitHub / Vercel: auto-deploy pipeline working
- Gumroad products created (name/price/description); Script Bundle's real buy link is wired in
- Comments: Supabase-backed, redesigned UI, 86 seed comments live
- **New this batch (committed locally as `8a71e45`, needs your copy+push):**
  - **Article & product images** — every article and product page now has a relevant Pexels photo (hero image + card thumbnails), with photo credit. Cached in `src/data/images.json` so it doesn't re-fetch on every build. To fetch images for new articles later: `PEXELS_API_KEY=<key> node scripts/fetch-images.mjs` (key is also stored in Vercel env vars now).
  - **Traffic analytics** — a first-party pageview tracker fires on every page load, and `/admin` has a new "Traffic" tab with Daily(30d)/Weekly(12mo)/Monthly(12mo) bar charts, total/7-day/today stat tiles, and top pages/referrers. Starts collecting data the moment this deploys — there's no historical data before that.
  - **Admin "Publish" tab (real CMS)** — a form in `/admin` to write a new article and schedule it, which commits directly to GitHub and triggers a deploy. **Needs one more setup step from you** (below) before it will actually work.
  - **Admin "SEO" tab** — shows the technical SEO checklist and current Gumroad links at a glance.

## ⚠️ Blocked on Supabase's own outage
Supabase's dashboard had a live platform incident while I was working (their own status banner confirmed it) — I could not reliably run the analytics table SQL through their web editor; it kept truncating/losing my input. **The table hasn't been created yet.** Once Supabase is stable, run this once in their SQL Editor (Project → SQL Editor → New query), paste and run `supabase/schema-analytics.sql`. Until that table exists, the Traffic tab will show "not set up yet."

## Remaining to-do (you)

1. **Copy the updated project folder and push** (same as before — copy fresh from `E:\Claude\Projects\officianthq`, then `git pull origin main --no-rebase` and `git push origin main`).
2. **Run the analytics table SQL** once Supabase is stable (see above).
3. **Set up the admin Publish tab fully** — it needs a `GITHUB_TOKEN` env var in Vercel with repo write access, which I deliberately did not create myself (handling a live write-access token isn't something I do without you directly generating and entering it):
   - GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic), scope: `repo`
   - Vercel → officianthq project → Settings → Environment Variables → Add: Key `GITHUB_TOKEN`, paste the token, save
   - Redeploy — after that, the Publish tab in `/admin` works end-to-end with no other tools needed
4. **Upload the 2 remaining product files to Gumroad** (docx files in `products-src/`) and publish all 3 products (still drafts).
5. **Create your admin login**: Supabase → Authentication → Users → Add user (your email + password) → log in at officianthq.space/admin.
6. Submit `https://officianthq.space/sitemap-index.xml` to Google Search Console.

## Article length — in progress
You're right that the current articles (~600-900 words) are too thin to rank for competitive terms. I'm expanding the target to **1,800-2,500+ words** (deeper examples, FAQs, sub-sections) for new articles going forward, and will work through rewriting the existing 22 in the same pass as writing the remaining ~118 keywords. This is the single biggest remaining piece of work — realistically spans multiple sessions, not one sitting.

## Content pipeline
- 150-keyword plan: `content-plan/keyword-map.csv`
- 27 articles written (22 published, 5 scheduled)
- Scheduling: `.github/workflows/daily-redeploy.yml` + Vercel Deploy Hook — publishes future-dated posts automatically


## Staggered publishing

Schedule articles with a date-only `pubDate`. The hourly redeploy workflow first runs `scripts/spread-publishing.mjs`, which rewrites each future date-only `pubDate` to a UTC datetime spread evenly across 6am-10pm US Eastern that day (15/day = every ~64 min; 50/day = every ~19 min), commits the change, then triggers the Vercel deploy. Articles that already have a time are never moved. Run `npm run spread -- --dry-run` to preview.
