import { AboutStory } from "@/components/about/about-story";
import { Approach } from "@/components/about/approach";
import { TechnologySection } from "@/components/about/technology-section";
import { TrustSection } from "@/components/about/trust-section";
import { ConsultationOptions } from "@/components/consultation/consultation-options";
import { FinalCta } from "@/components/consultation/final-cta";
import { HowItWorks } from "@/components/consultation/how-it-works";
import { KundaliCta } from "@/components/consultation/kundali-cta";
import { FaqSection } from "@/components/faq/faq-section";
import { Hero } from "@/components/hero/hero";
import { ServicesSection } from "@/components/services/services-section";
import { Testimonials } from "@/components/testimonials/testimonials";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ServicesSection />
      <HowItWorks />
      <ConsultationOptions />
      <AboutStory />
      <Approach />
      <KundaliCta />
      <TechnologySection />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}
