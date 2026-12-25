import { BlogPost } from "@/lib/content";

const DEFAULTS: BlogPost[] = [
  { title: "How to pick the right family health cover", category: "Health", date: "Dec 2026" },
  { title: "Comprehensive vs third-party: explained", category: "Car", date: "Dec 2026" },
  { title: "How much term insurance do you need?", category: "Life", date: "Dec 2026" },
];

export default function BlogSection({ posts }: { posts?: BlogPost[] }) {
  const list = posts && posts.length ? posts.slice(0, 6) : DEFAULTS;
  return (
    <section className="sec" id="blogs">
      <div className="wrap">
        <div className="sec-head"><span className="eyebrow">From our blog</span><h2>Insurance tips &amp; guides</h2></div>
        <div className="row3">
          {list.map((b, i) => (
            <div className="cardlite" key={i}>
              <div className={"thumb" + (b.img ? "" : " imgslot")} style={b.img ? { minHeight: 140, marginBottom: 14, borderRadius: 12, overflow: "hidden" } : undefined}>
                {b.img ? <img src={b.img} alt="" /> : <b>Image</b>}
              </div>
              {b.category && <span className="tag">{b.category}</span>}
              <h3>{b.title}</h3>
              {b.excerpt && <p>{b.excerpt}</p>}
              {b.date && <p style={{ color: "var(--muted)", fontSize: 12.5, marginTop: 6 }}>{b.date}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
