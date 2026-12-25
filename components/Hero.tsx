"use client";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { fetchSiteContent } from "@/lib/content";

type Props = {
  page: string;
  eyebrow: string;
  title: ReactNode;
  sub: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  svcLinks?: { label: string; href: string }[];
  imgLabel?: string;
};

export default function Hero(p: Props) {
  const [titleOv, setTitleOv] = useState<string | null>(null);
  const [subOv, setSubOv] = useState<string | null>(null);
  const [imgOv, setImgOv] = useState<string | null>(null);

  useEffect(() => {
    fetchSiteContent().then((c) => {
      const h = c.heroes?.[p.page];
      if (h?.title) setTitleOv(h.title);
      if (h?.sub) setSubOv(h.sub);
      if (h?.img) setImgOv(h.img);
    });
  }, [p.page]);

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">{p.eyebrow}</div>
          <h1 id="heroTitle" style={{ marginTop: 12 }}>{titleOv ? titleOv : p.title}</h1>
          <p id="heroSub">{subOv ? subOv : p.sub}</p>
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
        <div className="hero-img imgslot" id="heroImg" style={imgOv ? { padding: 0, border: "none", minHeight: 320, borderRadius: 16, overflow: "hidden" } : undefined}>
          {imgOv ? (
            <img src={imgOv} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <><b>{p.imgLabel || "Add hero image / banner"}</b><span>Upload a photo from the admin panel</span></>
          )}
        </div>
      </div>
    </section>
  );
}
