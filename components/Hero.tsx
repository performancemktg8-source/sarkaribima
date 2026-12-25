import Link from "next/link";
import { ReactNode } from "react";
import { HeroOverride } from "@/lib/content";

type Props = {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  svcLinks?: { label: string; href: string }[];
  imgLabel?: string;
  override?: HeroOverride; // from admin/db
};

export default function Hero(p: Props) {
  const o = p.override || {};
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">{p.eyebrow}</div>
          <h1 id="heroTitle" style={{ marginTop: 12 }}>{o.title ? o.title : p.title}</h1>
          <p id="heroSub">{o.sub ? o.sub : p.sub}</p>
          <div className="acts">
            <Link href={p.primaryHref || "#callback"} className="btn btn-gold">{p.primaryLabel || "Get a free quote"}</Link>
            {p.secondaryLabel && <Link href={p.secondaryHref || "#"} className="btn btn-ghost">{p.secondaryLabel}</Link>}
          </div>
          {p.svcLinks && (
            <div className="svclinks">
              {p.svcLinks.map((s, i) => (<Link key={i} href={s.href}>{s.label}</Link>))}
            </div>
          )}
        </div>
        <div className="hero-img imgslot" id="heroImg" style={o.img ? { padding: 0, border: "none", minHeight: 320, borderRadius: 16, overflow: "hidden" } : undefined}>
          {o.img ? (
            <img src={o.img} alt="" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <><b>{p.imgLabel || "Add hero image / banner"}</b><span>Upload a photo from the admin panel</span></>
          )}
        </div>
      </div>
    </section>
  );
}
