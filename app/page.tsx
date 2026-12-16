import { BUSINESS_INFO, SERVICES } from "@/lib/business";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ReviewProofSection } from "@/components/ReviewProofSection";
import { LocationHoursSection } from "@/components/LocationHoursSection";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: BUSINESS_INFO.name,
    telephone: BUSINESS_INFO.phoneDisplay,
    email: BUSINESS_INFO.email,
    hasMap: BUSINESS_INFO.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address,
      addressLocality: "Sharjah",
      addressRegion: "Sharjah",
      addressCountry: "AE",
    },
    openingHoursSpecification: DAYS_OF_WEEK.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: "00:00",
      closes: "23:59",
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_INFO.rating,
      reviewCount: BUSINESS_INFO.reviewCount,
    },
    makesOffer: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopPreviewBanner />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <ServicesGrid />
        <ReviewProofSection />
        <LocationHoursSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
