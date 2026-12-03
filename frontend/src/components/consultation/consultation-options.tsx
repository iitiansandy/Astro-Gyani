import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { PricingCard } from "@/components/consultation/pricing-card";
import { consultationPlans } from "@/data/consultations";

export function ConsultationOptions() {
  return (
    <Section id="consultations">
      <SectionHeading
        title="Choose your consultation"
        description="Message +91 70420 72054 on WhatsApp to book. A consultation is confirmed only after we speak."
      />
      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {consultationPlans.map((plan) => (
          <li key={plan.id}>
            <PricingCard plan={plan} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
