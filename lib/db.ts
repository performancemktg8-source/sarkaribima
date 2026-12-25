import "server-only";
import { neon } from "@neondatabase/serverless";
import { SiteContent, EMPTY_CONTENT, BlogPost } from "./content";

const url = process.env.DATABASE_URL;
const sql = url ? neon(url) : null;

export type Lead = {
  id: number; name: string; phone: string; city: string | null;
  product: string | null; created_at: string;
};

export async function getSiteContent(): Promise<SiteContent> {
  if (!sql) return EMPTY_CONTENT;
  try {
    const rows = (await sql`SELECT data FROM site_content WHERE id = 1`) as { data: SiteContent }[];
    if (!rows.length) return EMPTY_CONTENT;
    const d = rows[0].data || {};
    return { logo: d.logo ?? null, heroes: d.heroes ?? {}, blogs: Array.isArray(d.blogs) ? d.blogs : [] };
  } catch {
    return EMPTY_CONTENT;
  }
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  if (!sql) throw new Error("DATABASE_URL not configured");
  const payload = JSON.stringify({
    logo: content.logo ?? null,
    heroes: content.heroes ?? {},
    blogs: content.blogs ?? [],
  });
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
