import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/data/faq";

export function FaqSection() {
  return (
    <Section>
      <SectionHeading title="Questions, answered plainly" />
      <Accordion className="mx-auto mt-10 max-w-3xl border-t border-border">
        {faqs.map((item) => (
          <AccordionItem key={item.id} className="border-border">
            <AccordionTrigger className="min-h-12 py-4 text-base leading-snug hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
