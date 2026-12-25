import type { MetadataRoute } from "next";
import { CITIES, slugify } from "@/lib/cities";
import { PRODUCT_SLUGS } from "@/lib/products";
import { getSiteContent } from "@/lib/db";
import { isLive, postSlug, pageSlug } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getSiteContent();
  const now = new Date();
  const u = (path: string, priority: number) => ({ url: `${SITE_URL}${path}`, lastModified: now, priority });
  return [
    u("/", 1),
    ...PRODUCT_SLUGS.map((s) => u(`/${s}`, 0.9)),
    ...CITIES.map((city) => u(`/insurance/${slugify(city)}`, 0.7)),
    u("/blog", 0.6),
    ...(c.blogs || []).filter(isLive).map((b) => u(`/blog/${postSlug(b)}`, 0.6)),
    ...(c.pages || []).filter(isLive).map((p) => u(`/p/${pageSlug(p)}`, 0.4)),
  ];
}
