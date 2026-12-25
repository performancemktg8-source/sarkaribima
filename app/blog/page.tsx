import type { Metadata } from "next";
import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { getSiteContent } from "@/lib/db";
import { isLive, postSlug } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Insurance Tips & Guides — SarkariBima Blog",
  description: "Simple, practical guides on health, car, bike, life and travel insurance from SarkariBima, a private insurance broker in Uttar Pradesh.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndex() {
  const posts = ((await getSiteContent()).blogs || []).filter(isLive);
  return (
    <>
      <div className="crumb"><div className="wrap">
        <Link href="/">Home</Link><span className="sep">›</span><span className="cur">Blog</span>
      </div></div>
      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Blog</span><h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-.6px", marginTop: 8 }}>Insurance tips &amp; guides</h1><p>Plain-language advice to help you choose the right cover</p></div>
          {posts.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--muted)" }}>New articles are coming soon.</p>
          ) : (
            <div className="row3">
              {posts.map((b) => (
                <div className="cardlite" key={postSlug(b)}>
                  <Link className="cardlink" href={`/blog/${postSlug(b)}`}>
                    <div className={"thumb" + (b.img ? " has" : " imgslot")} style={b.img ? { minHeight: 140, marginBottom: 14, borderRadius: 12, overflow: "hidden" } : undefined}>
                      {b.img ? <img src={b.img} alt={b.title} loading="lazy" /> : <b>SarkariBima</b>}
                    </div>
                    {b.category && <span className="tag">{b.category}</span>}
                    <h3>{b.title}</h3>
                    {b.excerpt && <p>{b.excerpt}</p>}
                    {b.date && <p style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 6 }}>{b.date}</p>}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <CallbackForm defaultProduct="Health" />
    </>
  );
}
