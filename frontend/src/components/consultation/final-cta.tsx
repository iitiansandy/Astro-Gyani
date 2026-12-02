import { Container } from "@/components/common/container";
import { CtaLink } from "@/components/common/cta-link";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export function FinalCta() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="rounded-[2rem] border border-border bg-card/60 px-6 py-12 text-center md:px-12">
          <h2 className="font-display text-4xl leading-tight text-balance text-foreground sm:text-5xl">
            Have a question you&apos;d like to explore?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book a personalized consultation online or enquire about an offline consultation in Bengaluru.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaLink href="/consultation" className="w-full sm:w-auto">
              Book a Consultation
            </CtaLink>
            <WhatsAppButton className="w-full sm:w-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
