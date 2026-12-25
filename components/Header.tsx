"use client";
import Link from "next/link";
import { useState } from "react";

const CATS: { key: string; label: string; links: [string, string][] }[] = [
  { key: "car", label: "Car insurance", links: [["Car insurance", "/car-insurance"], ["Comprehensive", "/car-insurance"], ["Third-party", "/car-insurance"], ["Zero depreciation", "/car-insurance"]] },
  { key: "bike", label: "Bike insurance", links: [["Bike insurance", "/bike-insurance"], ["Comprehensive", "/bike-insurance"], ["Third-party", "/bike-insurance"]] },
  { key: "health", label: "Health insurance", links: [["Health insurance", "/health-insurance"], ["Family floater", "/health-insurance"], ["Senior citizen", "/health-insurance"]] },
  { key: "life", label: "Life insurance", links: [["Term insurance", "/life-insurance"], ["Child plan", "/life-insurance"], ["Pension / retirement", "/life-insurance"]] },
  { key: "travel", label: "Travel insurance", links: [["International travel", "/travel-insurance"], ["Student travel", "/travel-insurance"], ["Schengen visa", "/travel-insurance"]] },
];

export default function Header({ logo, phone }: { logo?: string | null; phone?: string }) {
  const [activeCat, setActiveCat] = useState("car");
  const [mobOpen, setMobOpen] = useState(false);

  return (
    <>
      <div className="strip">IRDAI registered broker&nbsp;•&nbsp;50+ insurers compared&nbsp;•&nbsp;Local help across Uttar Pradesh</div>
      <header className="hdr">
        <div className="bar">
          <Link href="/" className="logo" id="siteLogo">
            {logo ? (
              <img src={logo} alt="SarkariBima" />
            ) : (
              <>
                <svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3.5L6 10.5v11.4C6 32.6 13.3 41.4 24 44.5 34.7 41.4 42 32.6 42 21.9V10.5L24 3.5z" fill="#0a3a5c" /><path d="M24 10L12.5 14.4v7.3c0 7.1 4.6 12.9 11.5 15.3 6.9-2.4 11.5-8.2 11.5-15.3v-7.3L24 10z" fill="#0e4a72" /><path d="M17.5 24l4.3 4.3L31 18.8" stroke="#e3a93b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
                <div className="name">Sarkari<span>Bima</span></div>
              </>
            )}
          </Link>

          <nav className="nav">
            <div className="menu-item">
              <button className="menu-trigger" type="button">Products <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></svg></button>
              <div className="mega"><div className="mega-inner">
                <div className="mega-cats">
                  {CATS.map((c) => (
                    <button key={c.key} type="button" className={"cat" + (activeCat === c.key ? " active" : "")} onMouseEnter={() => setActiveCat(c.key)}>
                      {c.label}<svg className="ch" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
                    </button>
                  ))}
                </div>
                <div className="mega-links">
                  {CATS.map((c) => (
                    <div key={c.key} className={"panel" + (activeCat === c.key ? " active" : "")}>
                      <div className="ph">{c.label}</div>
                      {c.links.map((l, i) => (<Link key={i} href={l[1]}>{l[0]}</Link>))}
                    </div>
                  ))}
                </div>
                <Link className="mega-promo" href="#callback">
                  <div><div className="pt">Not sure which plan is right?</div><div className="ps">Fill the form in 2 minutes and our expert will call you back — free.</div></div>
                  <span className="pb-btn">Get a callback <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                </Link>
              </div></div>
            </div>
            <Link href="/#cities">Cities</Link>
            <Link href="/blog">Blogs</Link>
            <Link href="/p/claim-help">Claim help</Link>
            <Link href="/p/contact">Support</Link>
          </nav>

          <div className="hdr-cta">
            {phone ? <a className="phone" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a> : null}
            <Link href="#callback" className="btn btn-gold">Get Quote</Link>
            <button className="ham" type="button" aria-label="Menu" aria-expanded={mobOpen} onClick={() => setMobOpen(!mobOpen)}>
              <svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            </button>
          </div>
        </div>
        <div className={"mobmenu" + (mobOpen ? " open" : "")} onClick={() => setMobOpen(false)}>
          <Link href="/car-insurance">Car insurance</Link>
          <Link href="/bike-insurance">Bike insurance</Link>
          <Link href="/health-insurance">Health insurance</Link>
          <Link href="/life-insurance">Life insurance</Link>
          <Link href="/travel-insurance">Travel insurance</Link>
          <Link href="/#cities">Cities</Link>
          <Link href="/blog">Blogs</Link>
          <Link href="#callback">Get Quote</Link>
        </div>
      </header>
    </>
  );
}
