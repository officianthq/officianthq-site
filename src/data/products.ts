// Shop product registry — future product = add ONE entry here (+ thumbnail
// in public/images/products/). Shop page, cards and ItemList schema update
// automatically.
export interface ShopProduct {
  slug: string;
  name: string;
  price: number; // USD, 0 = free
  priceLabel: string;
  description: string; // short SEO-style description (~140-160 chars)
  image: string; // /images/products/<file>.jpg (800x800 thumb)
  url: string; // Gumroad product URL
  category: "bundle" | "product" | "card";
  badge?: string;
}

export const PRODUCTS: ShopProduct[] = [
  {
    slug: "complete-officiant-bundle",
    name: "Complete Officiant Bundle",
    price: 24,
    priceLabel: "$24",
    description:
      "6 full wedding ceremony scripts plus the first-time officiant checklist and timeline kit. Editable Word + PDF, instant download.",
    image: "/images/products/complete-bundle.jpg",
    url: "https://authorityaid.gumroad.com/l/uhhsg",
    category: "bundle",
    badge: "Best value",
  },
  {
    slug: "wedding-ceremony-script-bundle",
    name: "Wedding Ceremony Script Bundle",
    price: 19,
    priceLabel: "$19",
    description:
      "6 complete word-for-word ceremony scripts — classic, modern, short & sweet, interfaith, elopement and vow renewal. Word + PDF.",
    image: "/images/products/script-bundle.jpg",
    url: "https://authorityaid.gumroad.com/l/hafmam",
    category: "product",
  },
  {
    slug: "ceremony-wording-library",
    name: "Ceremony Wording Library",
    price: 14,
    priceLabel: "$14",
    description:
      "159 ready-to-read wording examples for every ceremony moment: openings, ring exchange, unity rituals, pronouncements and more.",
    image: "/images/products/wording-library.jpg",
    url: "https://authorityaid.gumroad.com/l/ceremony-wording-library",
    category: "product",
    badge: "New",
  },
  {
    slug: "wedding-vows-pack",
    name: "Wedding Vows Pack",
    price: 12,
    priceLabel: "$12",
    description:
      "106 wedding vow examples by tone and length — modern, romantic, funny, short, traditional — plus a write-your-own worksheet.",
    image: "/images/products/vows-pack.jpg",
    url: "https://authorityaid.gumroad.com/l/wedding-vows-pack",
    category: "product",
    badge: "New",
  },
  {
    slug: "state-by-state-officiant-legal-guide",
    name: "State-by-State Officiant Legal Quick Guide",
    price: 15,
    priceLabel: "$15",
    description:
      "All 50 states + DC in one quick reference: who can officiate, registration, witnesses and license return, with a summary table.",
    image: "/images/products/legal-guide.jpg",
    url: "https://authorityaid.gumroad.com/l/state-by-state-officiant-legal-guide",
    category: "product",
    badge: "New",
  },
  {
    slug: "first-time-officiant-checklist",
    name: "First-Time Officiant Checklist & Timeline Kit",
    price: 9,
    priceLabel: "$9",
    description:
      "12-week countdown, legal checklist, 30-minute rehearsal guide and day-of run sheet for friends officiating their first wedding.",
    image: "/images/products/checklist.jpg",
    url: "https://authorityaid.gumroad.com/l/lcmprp",
    category: "product",
  },
  {
    slug: "free-sample-script",
    name: "Free Sample: Short & Sweet Ceremony Script",
    price: 0,
    priceLabel: "Free",
    description:
      "A complete 7-8 minute wedding ceremony script, free. See the exact format of the full script bundle before you buy anything.",
    image: "/images/products/free-sample.jpg",
    url: "https://authorityaid.gumroad.com/l/lvawri",
    category: "product",
    badge: "Free",
  },

  // ---- Cards -------------------------------------------------------------
  // NOTE: card URLs below are PLACEHOLDERS. Replace each
  // PLACEHOLDER-* slug with the real Gumroad product URL after publishing
  // the card listings. Thumbnails are watermarked previews only; the clean
  // print-ready PDF is delivered via Gumroad after personalization.
  {
    slug: "exclusive-midnight-celestial-wedding-invitation",
    name: "Midnight Celestial Wedding Invitation",
    price: 49,
    priceLabel: "$49",
    description:
      "Exclusive one-of-one design, sold once only and then retired. Personalized proof in 24–48 hours.",
    image: "/images/products/ex01-midnight-celestial-invitation-preview.jpg",
    url: "https://authorityaid.gumroad.com/l/ibtwz",
    category: "card",
    badge: "Exclusive — 1 of 1",
  },
  {
    slug: "exclusive-terracotta-boho-arch-wedding-invitation",
    name: "Terracotta Boho Arch Wedding Invitation",
    price: 49,
    priceLabel: "$49",
    description:
      "Exclusive one-of-one design, sold once only and then retired. Personalized proof in 24–48 hours.",
    image: "/images/products/ex02-terracotta-boho-arch-invitation-preview.jpg",
    url: "https://authorityaid.gumroad.com/l/vlyxh",
    category: "card",
    badge: "Exclusive — 1 of 1",
  },
  {
    slug: "exclusive-black-tie-monogram-anniversary-invitation",
    name: "Black-Tie Monogram Anniversary Invitation",
    price: 49,
    priceLabel: "$49",
    description:
      "Exclusive one-of-one design, sold once only and then retired. Personalized proof in 24–48 hours.",
    image: "/images/products/ex03-black-tie-monogram-anniversary-preview.jpg",
    url: "https://authorityaid.gumroad.com/l/hmaicp",
    category: "card",
    badge: "Exclusive — 1 of 1",
  },
  {
    slug: "card-suite",
    name: "Wedding Card Suite — Invitation, Save the Date, RSVP & Thank You",
    price: 24,
    priceLabel: "$24",
    description:
      "Matching 4-card wedding suite, personalized with your names and date. Print-ready 5x7 PDF + JPG, proof included before delivery.",
    image: "/images/products/card-suite.jpg",
    url: "https://authorityaid.gumroad.com/l/mkaqot",
    category: "bundle",
    badge: "Cards",
  },
  {
    slug: "card-invitation-classic-gold",
    name: "Wedding Invitation — Classic Gold",
    price: 9,
    priceLabel: "$9",
    description:
      "Classic gold-border wedding invitation, personalized for you. Print-ready 5x7 PDF + JPG with a watermarked proof before delivery.",
    image: "/images/products/card-invitation-classic-gold.jpg",
    url: "https://authorityaid.gumroad.com/l/spwaue",
    category: "card",
    badge: "New",
  },
  {
    slug: "card-invitation-modern-sage",
    name: "Wedding Invitation — Modern Sage Arch",
    price: 9,
    priceLabel: "$9",
    description:
      "Modern sage-arch wedding invitation, personalized with your names, date and venue. Print-ready 5x7 PDF + JPG, proof included.",
    image: "/images/products/card-invitation-modern-sage.jpg",
    url: "https://authorityaid.gumroad.com/l/yahejw",
    category: "card",
    badge: "New",
  },
  {
    slug: "card-save-the-date",
    name: "Save the Date — Blush Botanical",
    price: 9,
    priceLabel: "$9",
    description:
      "Blush botanical save-the-date card, personalized for your wedding. Print-ready 5x7 PDF + JPG with proof before final delivery.",
    image: "/images/products/card-save-the-date.jpg",
    url: "https://authorityaid.gumroad.com/l/kwsoat",
    category: "card",
  },
  {
    slug: "card-anniversary",
    name: "Anniversary Card — Deep Sage & Gold",
    price: 9,
    priceLabel: "$9",
    description:
      "Elegant deep sage and gold anniversary card for milestone celebrations, personalized. Print-ready 5x7 PDF + JPG, proof included.",
    image: "/images/products/card-anniversary.jpg",
    url: "https://authorityaid.gumroad.com/l/gpukaw",
    category: "card",
  },
  {
    slug: "card-rsvp",
    name: "RSVP Card — Minimal Sage",
    price: 5,
    priceLabel: "$5",
    description:
      "Minimal sage RSVP card with accept/decline checkboxes, personalized with your reply date and contact. Print-ready PDF + JPG.",
    image: "/images/products/card-rsvp.jpg",
    url: "https://authorityaid.gumroad.com/l/kmrto",
    category: "card",
  },
  {
    slug: "card-thank-you",
    name: "Thank You Card — Sage & Gold Wreath",
    price: 5,
    priceLabel: "$5",
    description:
      "Sage and gold wreath thank-you card for wedding guests, personalized with your names and date. Print-ready 5x7 PDF + JPG.",
    image: "/images/products/card-thank-you.jpg",
    url: "https://authorityaid.gumroad.com/l/twpbio",
    category: "card",
  },
];
