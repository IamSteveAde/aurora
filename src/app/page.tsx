import { Metadata } from "next";

// Home sections
import Hero from "./components/home/hero";
import About from "./components/home/about";
import DiscoverProperties from "./components/home/property-option"; // mentor / platform section
import Listing from "./components/home/property-list";
import Testimonials from "./components/home/testimonial";
import History from "./components/home/history";
import Info from "./components/home/info";


// Global components


/* -------------------------------------
   METADATA — AURORA OS
------------------------------------- */
export const metadata: Metadata = {
  metadataBase: new URL("https://auroraos.org"),

  title: {
    default: "AURORA OS",
    template: "%s | AURORA OS",
  },

  description:
    "AURORA OS is a secure, purpose-built operating system for inclusive digital infrastructure — enabling access to finance, healthcare, commerce, and public services through trusted devices and compliant partnerships.",

  keywords: [
    "AURORA OS",
    "digital public infrastructure",
    "inclusive digital economy",
    "digital identity and payments",
    "financial inclusion Africa",
    "health and insurance technology",
    "government digital infrastructure",
    "public-private digital platforms",
    "emerging markets infrastructure",
    "regulator-aligned technology",
  ],

  openGraph: {
    title: "AURORA OS — Inclusive Digital Infrastructure",
    description:
      "The operating system for inclusive digital infrastructure — connecting millions to finance, healthcare, commerce, and opportunity.",
    url: "https://auroraos.org",
    siteName: "AURORA OS",
    type: "website",
    images: [
      {
        url: "https://auroraos.org/og/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "AURORA OS — The Operating System for Inclusive Digital Infrastructure",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "AURORA OS",
    description:
      "A secure operating system for inclusive digital infrastructure across emerging markets.",
    images: ["https://auroraos.org/og/og-cover.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://auroraos.org",
  },
};

/* -------------------------------------
   HOME PAGE
------------------------------------- */
export default function Home() {
  return (
    <main>
      {/* Audio welcome — brief, professional, plays once per visit */}
      

      {/* Core hero & positioning */}
      <Hero />
      <About />

      {/* Platform / WhatsApp / AI section */}
      <DiscoverProperties />

      {/* Workforce scope / industries / roles */}
      <Listing />

      {/* Trust & social proof */}
      <Testimonials />

      {/* Company journey, capability & infrastructure */}
      <History />
       <Info />
      
    </main>
  );
}
