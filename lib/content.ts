// Shared content types + small helpers (safe for server AND client components).
export type HeroOverride = { title?: string; sub?: string; img?: string };

export type BlogPost = {
  title: string;
  slug?: string;
  category?: string;
  date?: string;
  excerpt?: string;
  body?: string;
  img?: string;
  metaDesc?: string;
  published?: boolean; // undefined = published
};

export type CustomPage = {
  title: string;
  slug?: string;
  desc?: string;      // meta description
  img?: string;       // optional top image
  body?: string;
  menu?: "" | "company" | "legal"; // show a link in the footer
  published?: boolean;
};

export type Settings = {
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  irdai?: string;
};

export type SiteContent = {
  logo?: string | null;
  heroes?: Record<string, HeroOverride>;
  blogs?: BlogPost[];
  pages?: CustomPage[];
  media?: Record<string, string>; // image slots, see lib/slots.ts
  video?: string;                 // YouTube link or direct .mp4 link
  settings?: Settings;
};

export const EMPTY_CONTENT: SiteContent = {
  logo: null, heroes: {}, blogs: [], pages: [], media: {}, video: "", settings: {},
};

export function slugText(s: string): string {
  return (s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const isLive = (x: { published?: boolean }) => x.published !== false;
export const postSlug = (b: BlogPost) => b.slug || slugText(b.title);
export const pageSlug = (p: CustomPage) => p.slug || slugText(p.title);

// Replace {{phone}} {{email}} {{address}} {{irdai}} placeholders in page text.
export function fillTokens(text: string, s: Settings = {}): string {
  return (text || "")
    .replace(/\{\{phone\}\}/g, s.phone || "[phone]")
    .replace(/\{\{email\}\}/g, s.email || "[email]")
    .replace(/\{\{address\}\}/g, s.address || "[address]")
    .replace(/\{\{irdai\}\}/g, s.irdai || "[IRDAI registration no.]");
}

export function youtubeId(url: string): string | null {
  const m = (url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
