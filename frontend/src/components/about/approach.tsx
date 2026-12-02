import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { approachNote, principles } from "@/data/home";

export function Approach() {
  return (
    <Section tone="muted">
      <SectionHeading title="Astrology should be understandable" description={approachNote} />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {principles.map((principle, index) => (
          <li key={principle.title} className="rounded-2xl border border-border bg-background/40 p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">0{index + 1}</p>
            <h3 className="mt-3 font-display text-3xl text-foreground">{principle.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{principle.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
