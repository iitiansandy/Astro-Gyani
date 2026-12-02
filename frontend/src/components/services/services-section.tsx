import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <Section>
      <SectionHeading
        title="What would you like clarity on?"
        description="Choose the area you want to explore. Each consultation stays with that question."
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
