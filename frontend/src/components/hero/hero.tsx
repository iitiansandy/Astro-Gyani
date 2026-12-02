import { CelestialMark } from "@/components/common/celestial-mark";
import { Container } from "@/components/common/container";
import { CtaLink } from "@/components/common/cta-link";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:py-28">
        <div className="rise-in max-w-xl">
          <div className="flex items-start justify-between gap-4">
            <p className="pt-2 text-xs font-semibold tracking-[0.22em] text-primary uppercase">
              Modern Vedic Astrology
            </p>
            <CelestialMark className="h-16 w-16 shrink-0 text-primary lg:hidden" />
          </div>
          <h1 className="mt-4 font-display text-[2.45rem] leading-[1.05] tracking-[-0.025em] text-balance text-foreground sm:text-6xl lg:text-7xl">
            Understand Your Stars.
            <span className="mt-1 block text-primary italic">Understand Yourself.</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Personalized Vedic astrology consultations for career, relationships, marriage, finance and
            life&apos;s important transitions.
          </p>
          <p className="mt-4 text-sm tracking-wide text-foreground/80">{siteConfig.supporting}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/consultation" className="w-full sm:w-auto">
              Book a Consultation
            </CtaLink>
            <CtaLink href="/services" variant="secondary" className="w-full sm:w-auto">
              Explore Services
            </CtaLink>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Online consultations • Bengaluru offline consultations by appointment
          </p>
        </div>
        <div className="relative hidden justify-center lg:flex">
          <div aria-hidden="true" className="absolute inset-8 rounded-full bg-indigo/20 blur-3xl" />
          <CelestialMark className="relative h-full max-h-[440px] w-full text-primary" />
        </div>
      </Container>
    </section>
  );
}
