import { supabase } from "./supabaseClient";

export type HeroOverride = { title?: string; sub?: string; img?: string };
export type BlogPost = {
  title: string;
  category?: string;
  date?: string;
  excerpt?: string;
  body?: string;
  img?: string;
};
export type SiteContent = {
  logo?: string | null;
  heroes?: Record<string, HeroOverride>;
  blogs?: BlogPost[];
};

// Reads the single site_content row (id = 1). Returns {} if unavailable.
export async function fetchSiteContent(): Promise<SiteContent> {
  if (!supabase) return {};
  try {
    const { data, error } = await supabase
      .from("site_content")
      .select("data")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return {};
    return (data.data as SiteContent) || {};
  } catch {
    return {};
  }
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase
    .from("site_content")
    .upsert({ id: 1, data: content }, { onConflict: "id" });
  if (error) throw error;
}
