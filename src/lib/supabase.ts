import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

// Client-only: this uses the public anon key, which is safe to expose.
// Row Level Security (see supabase/schema.sql) controls what it can actually do.
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
