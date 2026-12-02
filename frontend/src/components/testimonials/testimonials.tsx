import { Section } from "@/components/common/section";
import { SectionHeading } from "@/components/common/section-heading";
import { testimonials, type Testimonial } from "@/data/home";

const placeholders = [
  {
    id: "placeholder-1",
    text: "Client testimonials will appear here as the practice grows.",
  },
  {
    id: "placeholder-2",
    text: "A note from a consultation can be added here, with permission.",
  },
  {
    id: "placeholder-3",
    text: "Ratings and review counts are not shown until they are real.",
  },
] as const;

function QuoteCard({ quote, name, context }: Testimonial) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card/70 p-6">
      <blockquote className="font-display text-2xl leading-snug text-foreground">“{quote}”</blockquote>
      <figcaption className="mt-6 text-sm text-muted-foreground">
        <span className="block text-foreground">{name}</span>
        {context}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow="Testimonials"
        title={hasTestimonials ? "Notes from clients" : "Client notes"}
        description="Client testimonials will appear here as the practice grows."
      />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {hasTestimonials
          ? testimonials.map((item) => (
              <li key={item.id}>
                <QuoteCard {...item} />
              </li>
            ))
          : placeholders.map((item) => (
              <li key={item.id}>
                <article className="flex h-full flex-col rounded-2xl border border-dashed border-primary/30 bg-background/30 p-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">Placeholder</p>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </li>
            ))}
      </ul>
    </Section>
  );
}
