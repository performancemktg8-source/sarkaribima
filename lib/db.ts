import "server-only";
import { cache } from "react";
import { neon } from "@neondatabase/serverless";
import { SiteContent, EMPTY_CONTENT, BlogPost, slugText } from "./content";

const url = process.env.DATABASE_URL;
const sql = url ? neon(url) : null;

export type Lead = {
  id: number; name: string; phone: string; city: string | null;
  product: string | null; created_at: string;
};

function uniqueSlugs<T extends { title: string; slug?: string }>(list: T[], fallback: string): T[] {
  const seen = new Set<string>();
  return list.map((x, i) => {
    let base = slugText(x.slug || x.title) || `${fallback}-${i + 1}`;
    let slug = base, n = 2;
    while (seen.has(slug)) slug = `${base}-${n++}`;
    seen.add(slug);
    return { ...x, slug };
  });
}

function normalize(d: Partial<SiteContent>): SiteContent {
  return {
    logo: d.logo ?? null,
    heroes: d.heroes ?? {},
    blogs: Array.isArray(d.blogs) ? d.blogs : [],
    pages: Array.isArray(d.pages) ? d.pages : [],
    media: d.media ?? {},
    video: d.video ?? "",
    settings: d.settings ?? {},
  };
}

export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!sql) return EMPTY_CONTENT;
  try {
    const rows = (await sql`SELECT data FROM site_content WHERE id = 1`) as { data: SiteContent }[];
    if (!rows.length) return EMPTY_CONTENT;
    return normalize(rows[0].data || {});
  } catch {
    return EMPTY_CONTENT;
  }
});

export async function saveSiteContent(content: SiteContent): Promise<void> {
  if (!sql) throw new Error("DATABASE_URL not configured");
  const clean = normalize(content);
  clean.blogs = uniqueSlugs(clean.blogs || [], "post").filter((b) => b.title.trim());
  clean.pages = uniqueSlugs(clean.pages || [], "page").filter((p) => p.title.trim());
  // drop empty media entries
  clean.media = Object.fromEntries(Object.entries(clean.media || {}).filter(([, v]) => v && v.trim()));
  const payload = JSON.stringify(clean);
  await sql`
    INSERT INTO site_content (id, data) VALUES (1, ${payload}::jsonb)
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
  `;
}

export async function insertLead(l: { name: string; phone: string; city: string; product: string }): Promise<void> {
  if (!sql) throw new Error("DATABASE_URL not configured");
  await sql`
    INSERT INTO leads (name, phone, city, product)
    VALUES (${l.name}, ${l.phone}, ${l.city}, ${l.product})
  `;
}

export async function listLeads(): Promise<Lead[]> {
  if (!sql) return [];
  const rows = (await sql`SELECT id, name, phone, city, product, created_at FROM leads ORDER BY created_at DESC LIMIT 1000`) as Lead[];
  return rows;
}

export type { BlogPost };
