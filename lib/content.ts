// Shared content types (used by server + client components).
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
export const EMPTY_CONTENT: SiteContent = { logo: null, heroes: {}, blogs: [] };
