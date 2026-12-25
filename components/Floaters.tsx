import Link from "next/link";
import { getSiteContent } from "@/lib/db";

export default async function Floaters() {
  const s = (await getSiteContent()).settings || {};
  const wa = (s.whatsapp || "").replace(/\D/g, "");
  const waHref = wa ? `https://wa.me/${wa.length === 10 ? "91" + wa : wa}?text=${encodeURIComponent("Hi, I need help with insurance.")}` : "#callback";
  const telHref = s.phone ? `tel:${s.phone.replace(/[^\d+]/g, "")}` : "#callback";
  return (
    <div className="floaters">
      <Link className="f-wa" href={waHref} aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z" /></svg><span className="fl">WhatsApp</span></Link>
      <Link className="f-call" href={telHref} aria-label="Call us"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg><span className="fl">Call now</span></Link>
    </div>
  );
}
