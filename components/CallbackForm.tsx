"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const PRODUCTS = ["Health", "Car", "Bike", "Term / Life", "Travel", "Home"];

export default function CallbackForm({ defaultProduct = "Health", defaultCity = "" }: { defaultProduct?: string; defaultCity?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(defaultCity);
  const [product, setProduct] = useState(defaultProduct);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = phone.replace(/\D/g, "");
    if (name.trim() === "" || p.length !== 10) {
      setErr("Please enter your name and a valid 10-digit mobile number.");
      return;
    }
    setErr("");
    setBusy(true);
    try {
      if (supabase) {
        const { error } = await supabase.from("leads").insert({
          name: name.trim(), phone: p, city: city.trim(), product
        });
        if (error) throw error;
      }
      setDone(true);
    } catch {
      // Still thank the user; the lead just wasn't stored (e.g. Supabase not configured yet)
      setDone(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="callback" id="callback">
      <div className="wrap">
        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>Free &amp; no obligation</div>
          <h2 style={{ marginTop: 10 }}>Request a call back now</h2>
          <p className="cs">Tell us what you&apos;d like to insure and our expert will call you back — compare plans, understand options and get the right cover.</p>
          <ul className="bul">
            <li><span className="ck"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" /></svg></span>Quotes from 50+ insurers</li>
            <li><span className="ck"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" /></svg></span>No pressure, honest advice</li>
            <li><span className="ck"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7" /></svg></span>Full support at claim time</li>
          </ul>
        </div>
        <div className="cform">
          {done ? (
            <div className="okmsg"><b>Thank you!</b><p>Our team will call you back shortly.</p></div>
          ) : (
            <>
              <h3>Get your free quote</h3>
              <div className="q">We&apos;ll call you within minutes</div>
              <form onSubmit={submit}>
                <div className="fld"><label>Your name</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
                <div className="fld"><label>Mobile number</label><input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="numeric" maxLength={10} placeholder="10-digit mobile" /></div>
                <div className="fld"><div className="two">
                  <div><label>City</label><input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Lucknow, Kanpur…" /></div>
                  <div><label>Insurance for</label>
                    <select value={product} onChange={(e) => setProduct(e.target.value)}>
                      {PRODUCTS.map((p) => (<option key={p}>{p}</option>))}
                    </select>
                  </div>
                </div></div>
                <button type="submit" className="btn btn-gold go" disabled={busy}>{busy ? "Sending…" : "Get a callback"}</button>
                {err && <div className="err">{err}</div>}
              </form>
              <div className="fine">By submitting, you allow us to call you about your request. No spam.</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
