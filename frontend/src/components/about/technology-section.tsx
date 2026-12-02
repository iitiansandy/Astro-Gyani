import { FlowList } from "@/components/common/flow-list";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { technologyFlow, technologyText } from "@/data/home";

export function TechnologySection() {
  return (
    <Section>
      <SectionHeading title="Technology meets traditional astrology" description={technologyText} />
      <FlowList steps={technologyFlow} />
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Chart calculation and any future software are separate from the conversation itself. This site does
        not currently offer automated predictions.
      </p>
    </Section>
  );
}
