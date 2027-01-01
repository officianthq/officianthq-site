// Site-wide configuration. Change domain/brand here only.
export const SITE_URL = "https://officianthq.space";
export const SITE_NAME = "Officiant HQ";
export const SITE_TAGLINE = "Scripts, checklists, and calm guidance for first-time wedding officiants";

// Gumroad product URLs.
export const GUMROAD_SCRIPTS = "https://authorityaid.gumroad.com/l/hafmam";
export const GUMROAD_CHECKLIST = "https://authorityaid.gumroad.com/l/lcmprp";
export const GUMROAD_BUNDLE = "https://authorityaid.gumroad.com/l/uhhsg";
export const GUMROAD_FREE_SAMPLE = "https://authorityaid.gumroad.com/l/lvawri";

export const CATEGORIES = {
  "scripts-wording": "Scripts & Wording",
  "legal-ordination": "Legal & Ordination",
  "ceremony-planning": "Ceremony Planning",
  "nerves-delivery": "Nerves & Delivery", "vows-readings": "Vows & Readings", "cards-stationery": "Cards & Stationery",
} as const;
export type CategorySlug = keyof typeof CATEGORIES; export const NAV_CATEGORIES = Object.fromEntries(Object.entries(CATEGORIES).filter(([slug]) => slug !== "nerves-delivery")) as Partial<typeof CATEGORIES>; // header nav; nerves-delivery lives in footer to avoid crowding
