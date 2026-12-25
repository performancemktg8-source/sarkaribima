import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Returns null if env vars are missing, so the site still builds/runs
// (forms and admin simply show a friendly "not configured" message).
export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null;
