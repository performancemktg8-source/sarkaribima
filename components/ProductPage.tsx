import Link from "next/link";
import Hero from "./Hero";
import StatBand from "./StatBand";
import ProcessBand from "./ProcessBand";
import Testimonials from "./Testimonials";
import CallbackForm from "./CallbackForm";
import { ProductConfig } from "@/lib/products";
import { CITIES, slugify } from "@/lib/cities";
import { getSiteContent } from "@/lib/db";
import Tile from "./Tile";

const Arrow = () => (<div className="arr"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>);

export default async function ProductPage({ p }: { p: ProductConfig }) {
  const cities = CITIES.slice(0, 15);
  const content = await getSiteContent();
  const override = content.heroes?.[p.page];
  const m = content.media || {};
  return (
    <>
      <div className="crumb"><div className="wrap">
        <Link href="/">Home</Link><span className="sep">›</span>
        <Link href={`/${p.slug}`}>{p.crumbParent}</Link><span className="sep">›</span>
        <span className="cur">{p.label}</span>
      </div></div>

      <Hero eyebrow={p.heroEyebrow}
        title={<>{p.heroTitle} <em>{p.heroEm}</em></>} sub={p.heroSub}
        primaryLabel="Speak to an expert" primaryHref="#callback"
        secondaryLabel="View coverage" secondaryHref="#coverage"
        imgLabel="Add hero image / banner" override={override} />

      <StatBand stats={p.stats} />

      <section className="sec intro">
        <div className="wrap">
          <div className="eyebrow">Overview</div>
          <h2 style={{ marginTop: 8 }}>{p.introHead}</h2>
          <p>{p.introText}</p>
          <ul className="bul">
            {p.introBullets.map((b, i) => (<li key={i}><span className="ck"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" /></svg></span>{b}</li>))}
          </ul>
        </div>
      </section>

      <section className="sec sec-white" id="coverage">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Coverage &amp; add-ons</span><h2>What your policy can cover</h2><p>Pick a base cover, then add protection where you need it</p></div>
          <div className="tm-grid">
            {p.coverage.map((c, i) => (
              <Link className="tmcard" href="#callback" key={i}><Tile src={m[`${p.page}.cov.${i}`]} /><h3>{c.title}</h3><p>{c.text}</p><Arrow /></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap"><div className="promo-band">
          <div>
            <h3>{p.promoTitle}</h3>
            <p>{p.promoText}</p>
            <Link href="#callback" className="btn btn-gold" style={{ marginTop: 16 }}>Check price now</Link>
            <p style={{ fontSize: 11.5, marginTop: 10, color: "#cfe3dd" }}>*Demo offer — actual figures vary.</p>
          </div>
          {m[`${p.page}.promo`] ? <div className="promo-img"><img src={m[`${p.page}.promo`]} alt="" /></div> : <div className="imgslot"><b>Banner image</b><span>Add from admin</span></div>}
        </div></div>
      </section>

      <ProcessBand title={p.processTitle} steps={p.steps} media={m} prefix={`${p.page}.step`} />

      <section className="sec sec-white">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Who it&apos;s for</span><h2>The right cover for everyone</h2></div>
          <div className="tm-grid">
            {p.useCases.map((c, i) => (
              <Link className="tmcard" href="#callback" key={i}><Tile src={m[`${p.page}.use.${i}`]} /><h3>{c.title}</h3><p>{c.text}</p><Arrow /></Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials items={p.reviews} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Why SarkariBima</span><h2>Why people in UP choose us</h2></div>
          <div className="why-grid">
            {p.why.map((c, i) => (<div className="whyc" key={i}><Tile src={m[`${p.page}.why.${i}`]} /><h3>{c.title}</h3><p>{c.text}</p></div>))}
          </div>
          <div style={{ textAlign: "center", marginTop: 28 }}><Link href="#callback" className="btn btn-navy">Talk to an expert</Link></div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Free guides</span><h2>Helpful guides</h2></div>
          <div className="row3">
            {p.guides.map((g, i) => (
              <div className="cardlite" key={i}>{m[`${p.page}.guide.${i}`] ? <div className="thumb has"><img src={m[`${p.page}.guide.${i}`]} alt="" /></div> : <div className="thumb imgslot"><b>Cover</b></div>}<span className="tag">{g.tag}</span><h3>{g.title}</h3><a className="lk" href="#">Download PDF <svg viewBox="0 0 24 24"><path d="M12 3v12M7 12l5 5 5-5M5 21h14" /></svg></a></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec faq">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
          <div className="faq-list">
            {p.faq.map((f, i) => (
              <details key={i} open={i === 0}><summary>{f.q}<span className="pm">+</span></summary><div className="ans">{f.a}</div></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec cities sec-white">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Locations</span><h2>{p.label} across Uttar Pradesh</h2></div>
          <div className="city-row">
            {cities.map((c) => (<Link key={c} href={`/insurance/${slugify(c)}`}>{c}</Link>))}
            <Link className="all" href="/insurance/lucknow">View all cities →</Link>
          </div>
        </div>
      </section>

      <CallbackForm defaultProduct={p.label.replace(" insurance", "")} />

      <section className="cta">
        <div className="wrap"><div className="cta-band">
          <div className="ct"><h2>Get covered the right way, today</h2><p>Compare, choose and get covered — with support that stays with you.</p></div>
          <Link href="#callback" className="btn btn-gold">Get a free quote</Link>
        </div></div>
      </section>
    </>
  );
}
