import { CtaLink } from "@/components/common/cta-link";
import { Section } from "@/components/common/section";
import { FinalCta } from "@/components/consultation/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { consultationHref } from "@/config/site";
import { getService } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

export const metadata = createPageMetadata({
  title: "Numerology",
  description: "Personalized numerology conversations based on your name and date of birth.",
  path: "/numerology",
});

export default function NumerologyPage() {
  const service = getService("numerology");

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHeader eyebrow="Numerology" title={service.title} description={service.summary} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              There is no numerology calculator on this site yet. A session is a conversation, not an
              automatic report.
            </p>
            <CtaLink href={consultationHref(service.interest)} className="mt-4">
              Request Consultation
            </CtaLink>
          </div>
          <aside className="h-fit rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
            Bring the name you use and your date of birth. The reading stays with those details and the
            question you want to explore.
          </aside>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
