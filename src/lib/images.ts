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
