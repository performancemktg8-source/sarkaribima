import "./globals.css";
import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floaters from "@/components/Floaters";
import { getSiteContent } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a3a5c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SarkariBima — Trusted Insurance in Uttar Pradesh",
  description: "SarkariBima is a private IRDAI-registered insurance broker in Uttar Pradesh. Compare health, car, bike, life and travel insurance from 50+ insurers with local claim support.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header logo={content.logo} phone={content.settings?.phone} />
        <main>{children}</main>
        <Footer />
        <Floaters />
      </body>
    </html>
  );
}
