import imagesCache from "../data/images.json";

interface CachedImage {
  url: string;
  width: number;
  height: number;
  alt: string;
  photographer: string;
  photographerUrl: string;
  pexelsUrl: string;
}

const cache = imagesCache as Record<string, CachedImage>;

export function getImage(key: string): CachedImage | null {
  return cache[key] || null;
}

export function sizedUrl(url: string, w: number): string {
  const u = new URL(url);
  u.searchParams.set("auto", "compress");
  u.searchParams.set("cs", "tinysrgb");
  u.searchParams.set("w", String(w));
  u.searchParams.delete("h");
  return u.href;
}
