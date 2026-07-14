# Officiant HQ — Status & Pipeline

## Live now
- Site: https://officianthq.space (Vercel, auto-deploys on push to `main`)
- GitHub: https://github.com/officianthq/officianthq-site (private)
- Supabase project: `officianthq's Project` (id `ohowojdrzhusefoyacnt`) — comments table live, 86 seed comments across all 22 published articles
- Gumroad products created (name/price/description done, **file upload still needed manually** — see below):
  - Wedding Ceremony Script Bundle — $19 — https://gumroad.com/products/hafmam/edit/content
  - First-Time Officiant Checklist & Timeline Kit — $9 — https://gumroad.com/products/lcmprp/edit/content
  - Complete Officiant Bundle — $24 — https://gumroad.com/products/uhhsg/edit/content

## Known bug — fix committed locally, needs push
`vercel.json` (cleanUrls) was added to fix a 404 on all article URLs (pages only resolved at `.html`). Committed locally as `619feb3`; **run `git push origin main` from `E:\Claude\Projects\officianthq`** to ship it, then Vercel will auto-redeploy in ~20s.

## Immediate to-do (you)
1. **Push the pending fix above.**
2. **Upload the 2 product files to Gumroad** (docx files are in `products-src/`), then set the 3 real Gumroad URLs in `src/config.ts` (`GUMROAD_SCRIPTS`, `GUMROAD_CHECKLIST`, `GUMROAD_BUNDLE`), commit, push.
3. **Publish the 3 Gumroad products** (currently drafts — "not currently for sale").
4. Submit `https://officianthq.space/sitemap-index.xml` to Google Search Console.

## Admin panel — what exists
`/admin` on the live site: password-gated (Supabase Auth email/password) dashboard to view and delete comments across all articles. **You need to create the admin login yourself**: Supabase dashboard → Authentication → Users → Add user (use your email + a password), then log in at officianthq.space/admin with those credentials.

What it does NOT do (by design, to keep the site static/fast/cheap):
- No article CRUD — articles are edited via git (markdown files in `src/content/blog/`), not a web UI. This is normal for a static site and keeps zero hosting cost beyond Supabase's free tier.
- No Gumroad price/URL editing from the admin — those live in `src/config.ts`.

If you want true no-code article editing later, the realistic upgrade path is a headless CMS with git-based publishing (e.g. Decap CMS) wired to the GitHub repo — a separate, scoped project.

## Content pipeline
- 150 keyword plan: `content-plan/keyword-map.csv`
- 27 articles written so far (22 published, 5 future-dated/scheduled: Jul 20 – Aug 17, 2026)
- ~123 keywords remain unwritten
- Scheduling mechanism: `.github/workflows/daily-redeploy.yml` needs a `VERCEL_DEPLOY_HOOK_URL` GitHub secret to auto-publish future-dated posts daily. **Not yet set up** — create a Deploy Hook in Vercel (Project Settings → Git → Deploy Hooks) and add it as a repo secret.

## Comments system
- Real, working: Supabase-backed, public read/insert, admin-only update/delete (RLS enforced)
- Comment form is live on every article page
- 86 seed comments (3-5 per published article + 1-2 in-character "Officiant HQ" author replies) already inserted
- Schema: `supabase/schema.sql` — already applied to the live project

## Next content batch (recommended order, ~15-20 articles at a time)
State law guides are the fastest to rank (low competition, clear search intent) — prioritize the remaining ~40 states before moving to the rest of the ceremony-planning/nerves-delivery keywords in `content-plan/keyword-map.csv`.
