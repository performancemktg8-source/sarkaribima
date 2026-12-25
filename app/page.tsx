import Link from "next/link";
import Hero from "@/components/Hero";
import StatBand from "@/components/StatBand";
import ProcessBand from "@/components/ProcessBand";
import Testimonials from "@/components/Testimonials";
import CallbackForm from "@/components/CallbackForm";
import BlogSection from "@/components/BlogSection";
import { CITIES, slugify } from "@/lib/cities";
import { getSiteContent } from "@/lib/db";
import Tile from "@/components/Tile";
import VideoEmbed from "@/components/VideoEmbed";
import { youtubeId } from "@/lib/content";

const Arrow = () => (<div className="arr"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>);

const PRODUCTS = [
  { k: "health", title: "Health insurance", text: "Cashless hospital cover for you and your family.", href: "/health-insurance" },
  { k: "car", title: "Car insurance", text: "Third-party, comprehensive and zero-dep plans.", href: "/car-insurance" },
  { k: "bike", title: "Bike insurance", text: "Two-wheeler cover and quick renewals.", href: "/bike-insurance" },
  { k: "life", title: "Term / Life insurance", text: "Protect your family's future at a low premium.", href: "/life-insurance" },
  { k: "travel", title: "Travel insurance", text: "Medical & baggage cover for 150+ countries.", href: "/travel-insurance" },
  { k: "home", title: "Home insurance", text: "Protect your home and belongings.", href: "#callback" },
];
const WHY = [
  ["Unbiased advice", "We compare many insurers and recommend what's right for you."],
  ["Fair pricing", "You pay the insurer's premium — our advice and support are free."],
  ["Real claim help", "A dedicated team guides you from start to settlement."],
  ["Local to UP", "On-ground support in Lucknow, Kanpur, Noida and more."],
  ["IRDAI registered", "A licensed, regulated insurance broker you can trust."],
  ["Simple & transparent", "Clear terms, no hidden charges, plain-language guidance."],
];
const REVIEWS = [
  { text: "Got my family health policy in one call, explained in simple words.", name: "Ramesh K.", city: "Lucknow" },
  { text: "Car renewal done in ten minutes and a better price than last year.", name: "Sunita D.", city: "Kanpur" },
  { text: "They guided me through the whole cashless claim after an accident.", name: "Amit S.", city: "Noida" },
  { text: "Honest advice on term insurance — exactly what my family needed.", name: "Pooja V.", city: "Agra" },
];
const FAQ = [
  ["Is SarkariBima a government website?", "No. SarkariBima is a private, IRDAI-registered insurance broker — not a government body. We help you compare and buy policies from many insurers."],
  ["Do you charge any fee for advice?", "No. You pay the insurer's premium; our advice and claim support are free."],
  ["Which insurers do you work with?", "We compare plans across 50+ insurers so you get the right cover at a fair price."],
  ["Do you help at claim time?", "Yes. A dedicated team guides you from filing the claim to settlement, with cashless options where available."],
  ["Which cities do you serve?", "Across Uttar Pradesh — Lucknow, Kanpur, Noida, Ghaziabad, Agra, Varanasi and many more."],
];

export const revalidate = 60;

export default async function Home() {
  const cities = CITIES.slice(0, 15);
  const content = await getSiteContent();
  const m = content.media || {};
  const insurers = [0, 1, 2, 3, 4, 5].map((i) => m[`insurer.${i}`]).filter(Boolean);
  const yt = youtubeId(content.video || "");
  const mp4 = /\.(mp4|webm)(\?.*)?$/i.test(content.video || "") ? content.video : undefined;
  return (
    <>
      <Hero eyebrow="Uttar Pradesh • IRDAI registered broker"
        title={<>The right insurance, <em>made simple</em></>}
        sub="Health, car, bike, life, travel or home — we compare 50+ insurers, explain everything in plain language, and stay with you through the claim."
        primaryLabel="Get a free quote" primaryHref="#callback"
        secondaryLabel="View products" secondaryHref="#products"
        svcLinks={[{ label: "Health", href: "/health-insurance" }, { label: "Car", href: "/car-insurance" }, { label: "Bike", href: "/bike-insurance" }, { label: "Term / Life", href: "/life-insurance" }, { label: "Travel", href: "/travel-insurance" }]}
        imgLabel="Add hero image / banner" override={content.heroes?.index} />

      {insurers.length > 0 && (
        <section className="sec logos" style={{ padding: "36px 0" }}>
          <div className="wrap">
            <div className="t">INSURERS WE WORK WITH</div>
            <div className="logo-row">
              {insurers.map((src, i) => (<div className="logo-slot has" key={i}><img src={src} alt="Insurer logo" loading="lazy" /></div>))}
            </div>
          </div>
        </section>
      )}

      <section className="sec sec-white" id="products">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Our products</span><h2>Insurance for every need</h2><p>Pick what you need — we&apos;ll handle the comparison and paperwork</p></div>
          <div className="tm-grid">
            {PRODUCTS.map((p, i) => (<Link className="tmcard" href={p.href} key={i}><Tile src={m[`home.tile.${p.k}`]} /><h3>{p.title}</h3><p>{p.text}</p><Arrow /></Link>))}
          </div>
        </div>
      </section>

      <StatBand stats={[{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 7, suffix: " min", label: "Avg. quote callback" }, { value: 5000, suffix: "+", label: "Cashless partners" }, { value: 24, suffix: "×7", label: "Claim support" }]} />

      <section className="video">
        <div className="wrap video-grid">
          <div>
            <span className="eyebrow">See how it works</span>
            <h2>Insurance explained in plain language</h2>
            <p>Watch a short walkthrough of how SarkariBima helps you compare 50+ insurers, choose the right cover, and get real support at claim time — without the jargon.</p>
            <div className="acts"><Link href="#callback" className="btn btn-gold">Talk to an expert</Link></div>
          </div>
          <VideoEmbed ytId={yt} mp4={mp4} thumb={m["home.video"]} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Why SarkariBima</span><h2>Why families in UP choose us</h2></div>
          <div className="why-grid">
            {WHY.map((w, i) => (<div className="whyc" key={i}><Tile src={m[`home.why.${i}`]} /><h3>{w[0]}</h3><p>{w[1]}</p></div>))}
          </div>
        </div>
      </section>

      <ProcessBand title="Get covered in 4 simple steps" media={m} prefix="home.step" steps={[
        { title: "Tell us your need", text: "Share who or what you want to insure." },
        { title: "Compare plans", text: "We line up quotes from 50+ insurers." },
        { title: "Choose with advice", text: "Our expert explains the best fit for you." },
        { title: "Get covered", text: "Buy online and get claim support built in." },
      ]} />

      <section className="bignum">
        <div className="wrap">
          <h2>Numbers that build trust</h2>
          <div className="bn-grid">
            <div className="bn"><div className="n">12,000+</div><div className="l">Families served</div></div>
            <div className="bn"><div className="n">98%</div><div className="l">Renewal satisfaction</div></div>
            <div className="bn"><div className="n">50+</div><div className="l">Insurer partners</div></div>
            <div className="bn"><div className="n">30+</div><div className="l">UP cities covered</div></div>
          </div>
          <p style={{ fontSize: 12, color: "#bfe0d8", marginTop: 24 }}>Demo figures — real numbers to be added later.</p>
        </div>
      </section>

      <Testimonials items={REVIEWS} />

      <section className="cta">
        <div className="wrap"><div className="cta-band">
          <div className="ct"><h2>Let&apos;s find you the right cover</h2><p>Compare, choose and get covered — with support that stays with you.</p></div>
          <Link href="#callback" className="btn btn-gold">Get a free quote</Link>
        </div></div>
      </section>

      <BlogSection posts={content.blogs} />

      <section className="sec faq sec-white">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">FAQ</span><h2>Frequently asked questions</h2></div>
          <div className="faq-list">
            {FAQ.map((f, i) => (<details key={i} open={i === 0}><summary>{f[0]}<span className="pm">+</span></summary><div className="ans">{f[1]}</div></details>))}
          </div>
        </div>
      </section>

      <section className="sec cities" id="cities">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Locations</span><h2>Insurance across Uttar Pradesh</h2><p>Local help in your city — pick yours</p></div>
          <div className="city-row">
            {cities.map((c) => (<Link key={c} href={`/insurance/${slugify(c)}`}>{c}</Link>))}
            <Link className="all" href="/insurance/lucknow">View all cities →</Link>
          </div>
        </div>
      </section>

      <CallbackForm defaultProduct="Health" />
    </>
  );
}
