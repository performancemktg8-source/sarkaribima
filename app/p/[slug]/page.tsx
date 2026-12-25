import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallbackForm from "@/components/CallbackForm";
import Rich from "@/components/Rich";
import { getSiteContent } from "@/lib/db";
import { isLive, pageSlug, fillTokens } from "@/lib/content";

export const revalidate = 60;

async function find(slug: string) {
  const c = await getSiteContent();
  const page = (c.pages || []).filter(isLive).find((p) => pageSlug(p) === slug);
  return { page, c };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { page, c } = await find(params.slug);
  if (!page) return { title: "Page not found — SarkariBima" };
  const desc = fillTokens(page.desc || "", c.settings) || undefined;
  return {
    title: `${page.title} — SarkariBima`,
    description: desc,
    alternates: { canonical: `/p/${pageSlug(page)}` },
    openGraph: { title: page.title, description: desc, images: page.img ? [page.img] : undefined },
  };
}

export default async function CustomPageView({ params }: { params: { slug: string } }) {
  const { page, c } = await find(params.slug);
  if (!page) notFound();
  return (
    <>
      <div className="crumb"><div className="wrap">
        <Link href="/">Home</Link><span className="sep">›</span><span className="cur">{page.title}</span>
      </div></div>
      <article className="sec">
        <div className="wrap">
          <header className="article-head"><h1>{page.title}</h1></header>
          {page.img && <div className="article-cover"><img src={page.img} alt={page.title} /></div>}
          <Rich text={fillTokens(page.body || "", c.settings)} />
        </div>
      </article>
      <CallbackForm defaultProduct="Health" />
    </>
  );
}
