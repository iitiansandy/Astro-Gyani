import { CtaLink } from "@/components/common/cta-link";
import { Section } from "@/components/common/section";
import { FinalCta } from "@/components/consultation/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceIcon } from "@/components/services/service-icon";
import { consultationHref } from "@/config/site";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Vedic astrology consultations for relationships, career, finance and marriage, plus numerology and Vastu guidance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What would you like clarity on?"
        description="Each conversation starts with your question. The notes below describe the kind of discussion, not a promised result."
      />
      <Section>
        <div className="space-y-16">
          {services.map((service) => (
            <article key={service.id} id={service.id} className="scroll-mt-28 grid gap-6 border-b border-border pb-16 last:border-b-0 last:pb-0 lg:grid-cols-[220px_minmax(0,1fr)]">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <ServiceIcon name={service.icon} className="size-5" />
                </div>
                <h2 className="mt-4 font-display text-4xl text-foreground">{service.title}</h2>
              </div>
              <div className="max-w-2xl">
                <p className="text-base leading-relaxed text-foreground">{service.summary}</p>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <CtaLink href={consultationHref(service.interest)} className="mt-6">
                  Request Consultation
                </CtaLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
