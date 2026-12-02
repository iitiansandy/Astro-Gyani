import { CtaLink } from "@/components/common/cta-link";
import type { ConsultationPlan } from "@/data/consultations";
import { cn } from "@/lib/utils";

export function PricingCard({ plan }: { plan: ConsultationPlan }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border bg-card/70 p-6 transition duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        plan.emphasized ? "border-primary/50" : "border-border hover:border-primary/40",
      )}
    >
      <h3 className="font-display text-3xl text-foreground">{plan.name}</h3>
      <p className="mt-2 text-sm tracking-wide text-primary">{plan.duration}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
      <p className="mt-6 font-display text-4xl text-foreground">{plan.price}</p>
      {plan.price.includes("XXX") ? (
        <p className="mt-1 text-xs text-muted-foreground">Placeholder until the fee is published.</p>
      ) : null}
      <CtaLink href={plan.href} variant={plan.emphasized ? "primary" : "secondary"} className="mt-6 w-full">
        {plan.cta}
      </CtaLink>
    </article>
  );
}
