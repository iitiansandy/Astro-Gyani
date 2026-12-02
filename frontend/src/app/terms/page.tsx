import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/common/section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms",
  description: "Terms for using the Astro Gyani website and requesting a consultation.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms"
        description="A consultation is a conversation. It is confirmed only after a reply, not by submitting the form."
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Astro Gyani offers personalized conversations based on traditional Vedic astrology, numerology,
            and Vastu. These are interpretive discussions. They are not guarantees, and they are not
            medical, legal, or financial advice.
          </p>
          <p>
            The fee is the price shown for that session, and it applies only when it has been agreed before
            the consultation. Submitting the request form saves the request. It does not confirm a booking
            or take a payment.
          </p>
          <p>
            If a time has been confirmed and you need to change it, send a message as early as you can.
            Another slot can be arranged.
          </p>
          <p>
            You are responsible for the birth details you share. If a time or place is uncertain, say so,
            because that uncertainty can change an interpretation.
          </p>
        </div>
      </Section>
    </>
  );
}
