// Site-wide configuration. Change domain/brand here only.
export const SITE_URL = "https://officianthq.space";
export const SITE_NAME = "Officiant HQ";
export const SITE_TAGLINE = "Scripts, checklists, and calm guidance for first-time wedding officiants";

// Gumroad product URLs — replace with your real Gumroad links after uploading.
export const GUMROAD_SCRIPTS = "https://gumroad.com/l/REPLACE-script-bundle";
export const GUMROAD_CHECKLIST = "https://gumroad.com/l/REPLACE-checklist-kit";
export const GUMROAD_BUNDLE = "https://gumroad.com/l/REPLACE-complete-bundle";

export const CATEGORIES = {
  "scripts-wording": "Scripts & Wording",
  "legal-ordination": "Legal & Ordination",
  "ceremony-planning": "Ceremony Planning",
  "nerves-delivery": "Nerves & Delivery",
} as const;
export type CategorySlug = keyof typeof CATEGORIES;
