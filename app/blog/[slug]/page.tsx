import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallbackForm from "@/components/CallbackForm";
import Rich from "@/components/Rich";
import { getSiteContent } from "@/lib/db";
import { isLive, postSlug, fillTokens } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

async function find(slug: string) {
  const c = await getSiteContent();
  const post = (c.blogs || []).filter(isLive).find((b) => postSlug(b) === slug);
  return { post, c };
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { post } = await find(params.slug);
  if (!post) return { title: "Article not found — SarkariBima" };
  const desc = post.metaDesc || post.excerpt || (post.body || "").replace(/[#*\[\]!()>-]/g, " ").replace(/\s+/g, " ").slice(0, 155);
  return {
    title: `${post.title} — SarkariBima`,
    description: desc,
    alternates: { canonical: `/blog/${postSlug(post)}` },
    openGraph: { title: post.title, description: desc, type: "article", images: post.img ? [post.img] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { post, c } = await find(params.slug);
  if (!post) notFound();
  const others = (c.blogs || []).filter(isLive).filter((b) => postSlug(b) !== params.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, image: post.img ? [post.img] : undefined,
    description: post.excerpt || undefined,
    author: { "@type": "Organization", name: "SarkariBima" },
    publisher: { "@type": "Organization", name: "SarkariBima" },
    mainEntityOfPage: `${SITE_URL}/blog/${postSlug(post)}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <div className="crumb"><div className="wrap">
        <Link href="/">Home</Link><span className="sep">›</span>
        <Link href="/blog">Blog</Link><span className="sep">›</span>
        <span className="cur">{post.title}</span>
      </div></div>
      <article className="sec">
        <div className="wrap">
          <header className="article-head">
            {post.category && <span className="eyebrow">{post.category}</span>}
            <h1>{post.title}</h1>
            {post.date && <div className="meta">{post.date} • By SarkariBima</div>}
          </header>
          {post.img && <div className="article-cover"><img src={post.img} alt={post.title} /></div>}
          <Rich text={fillTokens(post.body || post.excerpt || "", c.settings)} />
          <div className="rich" style={{ marginTop: 30 }}>
            <p style={{ fontSize: 13.5, color: "var(--muted)" }}>This article is for general information and is not insurance advice for your specific situation. Please read the policy wording before buying.</p>
          </div>
        </div>
      </article>
      {others.length > 0 && (
        <section className="sec sec-white">
          <div className="wrap">
            <div className="sec-head"><h2>More to read</h2></div>
            <div className="row3">
              {others.map((b) => (
                <div className="cardlite" key={postSlug(b)}>
                  <Link className="cardlink" href={`/blog/${postSlug(b)}`}>
                    <div className={"thumb" + (b.img ? " has" : " imgslot")} style={b.img ? { minHeight: 140, marginBottom: 14, borderRadius: 12, overflow: "hidden" } : undefined}>
                      {b.img ? <img src={b.img} alt={b.title} loading="lazy" /> : <b>SarkariBima</b>}
                    </div>
                    {b.category && <span className="tag">{b.category}</span>}
                    <h3>{b.title}</h3>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <CallbackForm defaultProduct="Health" />
    </>
  );
}
