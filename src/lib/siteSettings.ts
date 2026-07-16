import { supabase } from "./supabase";

// Build-time settings (meta-tag verification codes, etc.) that must be present in the
// static HTML itself, unlike GoogleAnalytics.astro which can load client-side. Cached
// in-process so a 150-page build does one query instead of 150.
let cache: Record<string, string | null> | null = null;

async function loadAll(): Promise<Record<string, string | null>> {
  if (cache) return cache;
  cache = {};
  if (!supabase) return cache;
  try {
    const { data } = await supabase.from("site_settings").select("key, value");
    for (const row of data || []) cache[row.key] = row.value;
  } catch {
    // Settings should never break a build.
  }
  return cache;
}

export async function getSiteSetting(key: string): Promise<string | null> {
  const all = await loadAll();
  return all[key] || null;
}
