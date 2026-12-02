import { AboutStory } from "@/components/about/about-story";
import { TrustSection } from "@/components/about/trust-section";
import { FinalCta } from "@/components/consultation/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "A software engineer studying Vedic astrology as a separate personal practice, offering consultations online and in Bengaluru.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="From Software Engineering to Astrology"
        description="A personal practice beside a career in software. The two are related by curiosity, not by a scientific claim."
      />
      <AboutStory showHeading={false} />
      <TrustSection />
      <FinalCta />
    </>
  );
}
