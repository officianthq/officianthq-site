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
  category: "Officiant" | "PDF Tools";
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
    category: "Officiant",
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
    category: "Officiant",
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
    category: "Officiant",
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
    category: "Officiant",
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
    category: "Officiant",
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
    category: "Officiant",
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
    category: "Officiant",
    badge: "Free",
  },
  {
    slug: "onlypdf-lifetime",
    name: "OnlyPDF Lifetime",
    price: 29,
    priceLabel: "$29",
    description:
      "Lifetime access to OnlyPDF browser PDF tools — merge, split, compress and convert PDFs online without installing software.",
    image: "/images/products/onlypdf-lifetime.jpg",
    url: "https://authorityaid.gumroad.com/l/gijuv",
    category: "PDF Tools",
  },
  {
    slug: "onlypdf-pro",
    name: "OnlyPDF Pro",
    price: 49,
    priceLabel: "$49/yr",
    description:
      "OnlyPDF Pro yearly plan: higher limits on all browser PDF tools for people who merge, split and convert documents every week.",
    image: "/images/products/onlypdf-pro.jpg",
    url: "https://authorityaid.gumroad.com/l/zwqhh",
    category: "PDF Tools",
  },
];
