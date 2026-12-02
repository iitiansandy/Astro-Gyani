import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { credentialNote, credentials } from "@/data/home";

export function TrustSection() {
  return (
    <Section tone="muted">
      <SectionHeading title="A modern approach to an ancient practice" />
      <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        {credentials.map((item) => (
          <li key={item.label} className="rounded-2xl border border-border bg-background/40 p-5">
            <p className="font-display text-3xl text-primary sm:text-4xl">{item.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.label}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">{credentialNote}</p>
    </Section>
  );
}
