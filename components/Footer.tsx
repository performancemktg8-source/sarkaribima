import Link from "next/link";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="about">
            <div className="logo"><div className="name" style={{ color: "#fff" }}>Sarkari<span style={{ color: "var(--gold)" }}>Bima</span></div></div>
            <p>Uttar Pradesh&apos;s trusted insurance partner. Health, motor, travel, home and life — all in one place, explained simply.</p>
          </div>
          <div><h4>Products</h4>
            <Link href="/health-insurance">Health</Link>
            <Link href="/car-insurance">Car &amp; Bike</Link>
            <Link href="/travel-insurance">Travel</Link>
            <Link href="/life-insurance">Term / Life</Link>
          </div>
          <div><h4>Company</h4>
            <Link href="/">About</Link>
            <Link href="#">Contact</Link>
            <Link href="/#blogs">Blogs</Link>
            <Link href="#">Claim help</Link>
          </div>
          <div><h4>Legal</h4>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Disclaimer</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
        <div className="disc">
          <b>Important notice:</b> SarkariBima is a <b>private insurance broker</b> — it is not a government body or official government website. IRDAI Registration No: <b>[to be added]</b> • Registered office: [address] • Insurance is the subject matter of solicitation.
        </div>
        <div className="copy">© 2026 SarkariBima. All rights reserved.</div>
      </div>
    </footer>
  );
}
