import { FlowList } from "@/components/common/flow-list";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { consultationSteps, processFlow } from "@/data/home";

export function HowItWorks() {
  return (
    <Section tone="muted">
      <SectionHeading title="Your consultation in 3 simple steps" />
      <FlowList steps={processFlow} />
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {consultationSteps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-border bg-background/40 p-6">
            <p className="font-display text-4xl text-primary">0{index + 1}</p>
            <h3 className="mt-3 font-display text-3xl text-foreground">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
