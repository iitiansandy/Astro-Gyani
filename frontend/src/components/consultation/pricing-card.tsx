import { WhatsAppButton } from "@/components/common/whatsapp-button";
import { bookingWhatsapp, type ConsultationPlan } from "@/data/consultations";
import { getWhatsappHref } from "@/config/site";
import { cn } from "@/lib/utils";

export function PricingCard({ plan }: { plan: ConsultationPlan }) {
  const whatsappHref = getWhatsappHref(plan.whatsappMessage, bookingWhatsapp.digits);

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border bg-card/70 p-6",
        plan.emphasized ? "border-primary/60 shadow-[0_20px_50px_-32px_oklch(0.8_0.07_85/0.7)]" : "border-border",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm tracking-wide text-primary">{plan.duration}</p>
        {plan.emphasized ? (
          <p className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Most chosen
          </p>
        ) : null}
      </div>
      <h3 className="mt-3 font-display text-3xl text-foreground">{plan.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
      <p className="mt-6 font-display text-4xl text-foreground">{plan.price}</p>
      <div className="mt-5 rounded-2xl border border-primary/30 bg-background/50 p-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">WhatsApp</p>
        <a
          href={whatsappHref ?? `https://wa.me/${bookingWhatsapp.digits}`}
          className="mt-1 block font-display text-[1.7rem] leading-tight text-foreground underline-offset-4 hover:text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {bookingWhatsapp.label}
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Message this number to book. A time is confirmed after we reply.
        </p>
      </div>
      <WhatsAppButton
        digits={bookingWhatsapp.digits}
        message={plan.whatsappMessage}
        variant={plan.emphasized ? "primary" : "secondary"}
        className="mt-4 w-full"
      >
        Message on WhatsApp
      </WhatsAppButton>
    </article>
  );
}
