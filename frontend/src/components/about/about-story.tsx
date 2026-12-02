import { PortraitPlaceholder } from "@/components/about/portrait";
import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { storyHeading, storyParagraphs } from "@/data/story";

export function AboutStory({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <Section>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(240px,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
        <PortraitPlaceholder />
        <div>
          {showHeading ? <SectionHeading title={storyHeading} /> : null}
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
