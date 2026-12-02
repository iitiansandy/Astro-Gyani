import { Container } from "@/components/common/container";
import { CtaLink } from "@/components/common/cta-link";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">404</p>
        <h1 className="mt-3 font-display text-5xl text-foreground">This page is not here.</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          The link may be out of date. You can return home or request a consultation.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <CtaLink href="/">Back home</CtaLink>
          <CtaLink href="/consultation" variant="secondary">
            Book a Consultation
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}
