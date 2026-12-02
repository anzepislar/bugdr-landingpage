import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { FeatureSections } from "@/components/landing/feature-sections";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { SITE_URL } from "@/lib/site";
import { JourneyLines } from "@/components/landing/journey-lines";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/dev/" } };

// Structured data. No aggregateRating until there are real reviews, and
// no SearchAction: /problems doesn't exist on this site yet.
// One object with @graph rather than a top-level array: some JSON-LD
// readers (browser extensions) assume `data["@context"]` exists and crash.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Bugdr",
      url: SITE_URL,
      description:
        "A coding practice platform where software engineers debug real production bugs instead of toy algorithm puzzles. Features company tracks built from real bugs fixed in well-known companies' public open-source repositories, AI-powered feedback, and real-world scenarios.",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      offers: [
        { "@type": "Offer", name: "Free", price: "0", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Pro", price: "19.99", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Max", price: "169", priceCurrency: "EUR" },
      ],
    },
    {
      "@type": "WebSite",
      name: "Bugdr",
      url: SITE_URL,
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main id="top" className="relative">
        <Hero />
        <FeatureSections />
        <div aria-hidden className="feature-divider" />
        <Pricing />
        <div aria-hidden className="feature-divider" />
        <Faq />
        <JourneyLines />
      </main>
      <Footer />
    </>
  );
}
