import Link from "next/link";
import { getSiteContent } from "@/lib/db";
import { isLive, pageSlug } from "@/lib/content";

export default async function Footer() {
  const c = await getSiteContent();
  const s = c.settings || {};
  const pages = (c.pages || []).filter(isLive);
  const company = pages.filter((p) => p.menu === "company");
  const legal = pages.filter((p) => p.menu === "legal");
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="about">
            <div className="logo"><div className="name" style={{ color: "#fff" }}>Sarkari<span style={{ color: "var(--gold)" }}>Bima</span></div></div>
            <p>Uttar Pradesh&apos;s trusted insurance partner. Health, motor, travel, home and life — all in one place, explained simply.</p>
            {(s.phone || s.email || s.address) && (
              <p style={{ marginTop: 12, lineHeight: 1.8 }}>
                {s.phone && <>Call: <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a><br /></>}
                {s.email && <>Email: <a href={`mailto:${s.email}`}>{s.email}</a><br /></>}
                {s.address && <>{s.address}</>}
              </p>
            )}
          </div>
          <div><h4>Products</h4>
            <Link href="/health-insurance">Health</Link>
            <Link href="/car-insurance">Car</Link>
            <Link href="/bike-insurance">Bike</Link>
            <Link href="/travel-insurance">Travel</Link>
            <Link href="/life-insurance">Term / Life</Link>
          </div>
          <div><h4>Company</h4>
            {company.map((p) => <Link key={pageSlug(p)} href={`/p/${pageSlug(p)}`}>{p.title}</Link>)}
            <Link href="/blog">Blogs</Link>
            <Link href="/#cities">Cities</Link>
          </div>
          <div><h4>Legal</h4>
            {legal.map((p) => <Link key={pageSlug(p)} href={`/p/${pageSlug(p)}`}>{p.title}</Link>)}
            <Link href="/admin">Admin</Link>
          </div>
        </div>
        <div className="disc">
          <b>Important notice:</b> SarkariBima is a <b>private insurance broker</b> — it is not a government body or official government website. IRDAI Registration No: <b>{s.irdai || "[to be added]"}</b>{s.address ? <> • Registered office: {s.address}</> : null} • Insurance is the subject matter of solicitation.
        </div>
        <div className="copy">© 2026 SarkariBima. All rights reserved.</div>
      </div>
    </footer>
  );
}
