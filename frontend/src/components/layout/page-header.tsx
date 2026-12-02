import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="border-b border-border/70 py-14 md:py-20">
      <Container>
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </Container>
    </header>
  );
}
