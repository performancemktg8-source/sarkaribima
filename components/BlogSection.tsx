import Link from "next/link";
import { BlogPost, isLive, postSlug } from "@/lib/content";

const DEFAULTS: BlogPost[] = [
  { title: "How to pick the right family health cover", category: "Health", date: "Dec 2026" },
  { title: "Comprehensive vs third-party: explained", category: "Car", date: "Dec 2026" },
  { title: "How much term insurance do you need?", category: "Life", date: "Dec 2026" },
];

export default function BlogSection({ posts }: { posts?: BlogPost[] }) {
  const live = (posts || []).filter(isLive);
  const real = live.length > 0;
  const list = real ? live.slice(0, 6) : DEFAULTS;
  return (
    <section className="sec" id="blogs">
      <div className="wrap">
        <div className="sec-head"><span className="eyebrow">From our blog</span><h2>Insurance tips &amp; guides</h2></div>
        <div className="row3">
          {list.map((b, i) => {
            const card = (
              <>
                <div className={"thumb" + (b.img ? " has" : " imgslot")} style={b.img ? { minHeight: 140, marginBottom: 14, borderRadius: 12, overflow: "hidden" } : undefined}>
                  {b.img ? <img src={b.img} alt={b.title} loading="lazy" /> : <b>Image</b>}
                </div>
                {b.category && <span className="tag">{b.category}</span>}
                <h3>{b.title}</h3>
                {b.excerpt && <p>{b.excerpt}</p>}
                {b.date && <p style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 6 }}>{b.date}</p>}
              </>
            );
            return (
              <div className="cardlite" key={i}>
                {real ? <Link className="cardlink" href={`/blog/${postSlug(b)}`}>{card}</Link> : card}
              </div>
            );
          })}
        </div>
        {real && <div style={{ textAlign: "center", marginTop: 26 }}><Link href="/blog" className="btn btn-navy">View all posts</Link></div>}
      </div>
    </section>
  );
}
