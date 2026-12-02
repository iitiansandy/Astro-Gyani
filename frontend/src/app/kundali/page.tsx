import { Section } from "@/components/common/section";
import { FinalCta } from "@/components/consultation/final-cta";
import { KundaliForm } from "@/components/forms/kundali-form";
import { PageHeader } from "@/components/layout/page-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Free Kundali",
  description:
    "A placeholder for free Kundali generation. Birth-chart calculation is planned for a later phase and is not available yet.",
  path: "/kundali",
});

export default function KundaliPage() {
  return (
    <>
      <PageHeader
        eyebrow="Free Kundali"
        title="Get Your Free Kundali"
        description="Generate your birth chart and explore your planetary placements, houses, Rashi and Nakshatra."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              A Kundali, or birth chart, is a map of planetary positions for a date, time, and place of birth.
              Reading it is a traditional interpretive practice.
            </p>
            <p>
              The calculation engine is not part of this version. The form below is a preview of the details
              it will eventually ask for. Submitting it does not create a chart.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-border bg-card/60 p-5 sm:p-7">
            <KundaliForm />
          </div>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
