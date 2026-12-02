import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/common/section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Disclaimer",
  description:
    "Astrology on this site is traditional interpretation and personal guidance, not scientific, medical, legal, or financial advice.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Disclaimer"
        title="Disclaimer"
        description="Please read this before booking. It explains what a consultation is, and what it is not."
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Consultations offer traditional interpretation and personal guidance. They are a framework for
            reflection. They do not predict a fixed future, and they do not replace your own decisions.
          </p>
          <p>
            Nothing on this website is medical, mental-health, legal, or financial advice. Do not delay
            professional care, or make a money, legal, or health decision, because of an astrological
            conversation.
          </p>
          <p>
            Academic degrees and software-engineering experience are described so you know the
            practitioner&apos;s other background. They are not presented as scientific validation of
            astrology.
          </p>
          <p>
            If a traditional remedy is mentioned, it is cultural context. It is not a prescription, and it
            is not a promise of a result.
          </p>
          <p>
            Free Kundali calculation, numerology calculations, and automated interpretation are not
            available in this version. No chart or score on this site should be treated as generated,
            because none is.
          </p>
        </div>
      </Section>
    </>
  );
}
