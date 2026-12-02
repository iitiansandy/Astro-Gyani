import { CtaLink } from "@/components/common/cta-link";
import { Section } from "@/components/common/section";
import { FinalCta } from "@/components/consultation/final-cta";
import { PageHeader } from "@/components/layout/page-header";
import { consultationHref } from "@/config/site";
import { getService } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

export const metadata = createPageMetadata({
  title: "Vastu",
  description: "Practical Vastu-oriented guidance for a home, workspace, or property in Bengaluru or online.",
  path: "/vastu",
});

export default function VastuPage() {
  const service = getService("vastu");

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHeader eyebrow="Vastu" title={service.title} description={service.summary} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Share a simple description of the space and what you want to understand. Photos or a floor
              plan can help, and they are optional.
            </p>
            <CtaLink href={consultationHref(service.interest)} className="mt-4">
              Request Consultation
            </CtaLink>
          </div>
          <aside className="h-fit rounded-2xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
            Vastu notes here are traditional and practical. They are not a structural inspection and they
            are not a reason to fear a home.
          </aside>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
