import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StatBand from "@/components/StatBand";
import CallbackForm from "@/components/CallbackForm";
import Tile from "@/components/Tile";
import { getSiteContent } from "@/lib/db";
import { CITIES, slugify, cityFromSlug } from "@/lib/cities";

const Arrow = () => (<div className="arr"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></div>);

const PRODUCTS = [
  { title: "Health insurance", text: "Cashless hospital cover for you and your family.", href: "/health-insurance" },
  { title: "Car insurance", text: "Third-party, comprehensive and zero-dep plans.", href: "/car-insurance" },
  { title: "Bike insurance", text: "Two-wheeler cover and quick renewals.", href: "/bike-insurance" },
  { title: "Term / Life insurance", text: "Protect your family's future at a low premium.", href: "/life-insurance" },
  { title: "Travel insurance", text: "Medical & baggage cover for 150+ countries.", href: "/travel-insurance" },
  { title: "Home insurance", text: "Protect your home and belongings.", href: "#callback" },
];
const WHY = [
  ["Local to your city", "On-ground support and guidance where you live."],
  ["50+ insurers", "We compare many insurers for the best price."],
  ["Real claim help", "A dedicated team from start to settlement."],
  ["Fair pricing", "Insurer's premium, with free advice and support."],
  ["IRDAI registered", "A licensed, regulated insurance broker."],
  ["Simple & transparent", "Plain-language guidance, no hidden charges."],
];

export const revalidate = 60;

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: slugify(c) }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = cityFromSlug(params.city);
  if (!city) return { title: "Insurance in Uttar Pradesh — SarkariBima" };
  return {
    title: `Insurance in ${city}, Uttar Pradesh — SarkariBima`,
    description: `Compare health, car, bike, life and travel insurance in ${city} across 50+ insurers, with local claim support. Request a free callback from SarkariBima.`,
  };
}

export default async function CityPage({ params }: { params: { city: string } }) {
  const city = cityFromSlug(params.city);
  if (!city) notFound();
  const m = (await getSiteContent()).media || {};
  const tileKeys = ["health", "car", "bike", "life", "travel", "home"];
  const others = CITIES.slice(0, 15);
  return (
    <>
      <div className="crumb"><div className="wrap">
        <Link href="/">Home</Link><span className="sep">›</span>
        <Link href="/#cities">Cities</Link><span className="sep">›</span>
        <span className="cur">{city}</span>
      </div></div>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">{city} • Uttar Pradesh</div>
            <h1 style={{ marginTop: 12 }}>Insurance in <em>{city}</em></h1>
            <p>Health, car, bike, life and travel cover in {city} — compared across 50+ insurers, with local claim support. Request a free callback.</p>
            <div className="acts">
              <Link href="#callback" className="btn btn-gold">Get a free quote</Link>
              <Link href="#products" className="btn btn-ghost">View products</Link>
            </div>
          </div>
          <div className="hero-img imgslot"><b>Add a {city} image</b><span>City photo (optional)</span></div>
        </div>
      </section>

      <StatBand stats={[{ value: 50, suffix: "+", label: "Insurers compared" }, { value: 7, suffix: " min", label: "Quote callback" }, { value: 5000, suffix: "+", label: "Cashless partners" }, { value: 24, suffix: "×7", label: "Claim support" }]} />

      <section className="sec sec-white" id="products">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Products</span><h2>Insurance products in {city}</h2><p>Pick what you need — we handle the comparison</p></div>
          <div className="tm-grid">
            {PRODUCTS.map((p, i) => (<Link className="tmcard" href={p.href} key={i}><Tile src={m[`home.tile.${tileKeys[i]}`]} /><h3>{p.title}</h3><p>{p.text}</p><Arrow /></Link>))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">Why SarkariBima</span><h2>Why {city} chooses us</h2></div>
          <div className="why-grid">
            {WHY.map((w, i) => (<div className="whyc" key={i}><div className="tile" /><h3>{w[0]}</h3><p>{w[1]}</p></div>))}
          </div>
        </div>
      </section>

      <CallbackForm defaultProduct="Health" defaultCity={city} />

      <section className="sec cities sec-white">
        <div className="wrap">
          <div className="sec-head"><span className="eyebrow">All locations</span><h2>Other cities we serve</h2></div>
          <div className="city-row">
            {others.filter((c) => c !== city).map((c) => (<Link key={c} href={`/insurance/${slugify(c)}`}>{c}</Link>))}
          </div>
        </div>
      </section>
    </>
  );
}
