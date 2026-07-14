# Gumroad Setup Guide — Officiant HQ

This is a step-by-step guide for launching the 3 products on Gumroad and connecting them to the site.

## 1. Create your Gumroad account

Go to gumroad.com → Sign Up. Use the email you want customer receipts/support to go to. Verify your email and complete the payout setup (bank account or PayPal) under Settings → Payments — you'll need this before you can receive money, but you can create products before finishing it.

## Before you start: export PDFs (optional but recommended)

The two product files are delivered as ready-to-use `.docx` (Word) documents — fully editable, which is what most officiants want anyway. Gumroad accepts `.docx` uploads directly, so you can skip this step entirely. If you'd like to *also* offer a PDF version: open each file in Word or Google Docs and use File → Save As / Download → PDF (10 seconds each). Then upload both formats to the same Gumroad product.

## 2. Create Product 1: Wedding Ceremony Script Bundle

- Product name: `Wedding Ceremony Script Bundle`
- Price: `$19`
- Upload `products-src/01-ceremony-script-bundle/Wedding-Ceremony-Script-Bundle.docx` (all 6 scripts + section library + worksheet in one document)
- Cover image: use a simple text-based cover (canva.com, free) — "6 Ceremony Scripts for First-Time Officiants"
- Description: copy from `products-src/01-ceremony-script-bundle/listing-copy.md`
- Publish, then copy the product URL (looks like `https://[you].gumroad.com/l/xxxxx`)

## 3. Create Product 2: First-Time Officiant Checklist & Timeline Kit

- Product name: `First-Time Officiant Checklist & Timeline Kit`
- Price: `$9`
- Upload `products-src/02-checklist-timeline-kit/Officiant-Checklist-Timeline-Kit.docx`
- Description: from `listing-copy.md` in that folder
- Publish, copy the URL

## 4. Create Product 3: Complete Officiant Bundle

- Product name: `Complete Officiant Bundle`
- Price: `$24`
- Upload both `.docx` files from the two folders above
- Description: from `products-src/03-complete-bundle/listing-copy.md`
- Publish, copy the URL

## 5. Wire the URLs into the site

Open `src/config.ts` in the project and replace these three lines with your real Gumroad URLs:

```ts
export const GUMROAD_SCRIPTS = "https://gumroad.com/l/REPLACE-script-bundle";
export const GUMROAD_CHECKLIST = "https://gumroad.com/l/REPLACE-checklist-kit";
export const GUMROAD_BUNDLE = "https://gumroad.com/l/REPLACE-complete-bundle";
```

Commit and push — Vercel will redeploy automatically with the live buy links.

## 6. Optional but recommended

- Turn on Gumroad's "Discover" toggle (free extra exposure in Gumroad's marketplace).
- Set up a simple thank-you-page upsell in Gumroad (e.g., script buyers get offered the bundle).
- Add your Gumroad products to Gumroad's affiliate program later if you want others to promote them.
