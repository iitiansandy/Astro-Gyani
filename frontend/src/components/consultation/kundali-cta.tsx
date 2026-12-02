import { CtaLink } from "@/components/common/cta-link";

export function KundaliCta() {
  return (
    <section className="px-5 py-4 sm:px-6 lg:px-8" aria-labelledby="kundali-cta-title">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-primary/30 bg-[radial-gradient(ellipse_at_top_left,oklch(0.32_0.05_285/0.55),transparent_55%),var(--card)] px-6 py-12 md:px-12 md:py-16">
        <p className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">Free Kundali</p>
        <h2
          id="kundali-cta-title"
          className="mt-3 max-w-xl font-display text-4xl leading-tight text-foreground sm:text-5xl"
        >
          Get Your Free Kundali
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Generate your birth chart and explore your planetary placements, houses, Rashi and Nakshatra.
        </p>
        <CtaLink href="/kundali" className="mt-8 w-full sm:w-auto">
          Generate Free Kundali
        </CtaLink>
      </div>
    </section>
  );
}
