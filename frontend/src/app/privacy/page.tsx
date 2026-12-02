import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/common/section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "How Astro Gyani handles the details you type into this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy Policy"
        description="How a consultation request is stored, and what the Kundali form does not keep."
      />
      <Section>
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            The consultation form asks for your name, WhatsApp number, email, area of interest, consultation
            type, preferred date and time, and your question. The Kundali form asks for a name, date of
            birth, optional time of birth, and place of birth.
          </p>
          <p>
            A consultation request is sent to our server, stored, and emailed to the practitioner so we can
            reply and confirm a time. The
            form does not take payment and does not reserve a slot by itself. The Kundali form does not send
            or store what you type. Birth-chart calculation is not available in this version.
          </p>
          <p>
            Saved details are used only to respond to that request. They are not sold, and this site does
            not include advertising trackers. To ask for a saved request to be deleted, message us on
            WhatsApp. Messages sent through WhatsApp or email are handled by those services under their own
            policies.
          </p>
        </div>
      </Section>
    </>
  );
}
