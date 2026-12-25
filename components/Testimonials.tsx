"use client";
import { useRef } from "react";

export type Review = { text: string; name: string; city: string };

export default function Testimonials({ items }: { items: Review[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dx: number) => ref.current?.scrollBy({ left: dx, behavior: "smooth" });
  const initials = (n: string) => n.split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase();
  return (
    <section className="sec sec-white">
      <div className="wrap">
        <div className="sec-head"><span className="eyebrow">Testimonials</span><h2>What our customers say</h2></div>
        <div className="tst" ref={ref}>
          {items.map((r, i) => (
            <div className="tcard" key={i}>
              <div className="stars">★★★★★</div>
              <p>{r.text}</p>
              <div className="who"><div className="av">{initials(r.name)}</div><div><b>{r.name}</b><small>{r.city}</small></div></div>
            </div>
          ))}
        </div>
        <div className="tst-ctrl">
          <button aria-label="Previous" onClick={() => scroll(-360)}><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button>
          <button aria-label="Next" onClick={() => scroll(360)}><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
        <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)", marginTop: 14 }}>Demo reviews — real reviews to be added.</p>
      </div>
    </section>
  );
}
