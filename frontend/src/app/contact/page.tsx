import { Section } from "@/components/common/section";
import { WhatsAppButton } from "@/components/common/whatsapp-button";
import { ConsultationRequest } from "@/components/forms/consultation-request";
import { PageHeader } from "@/components/layout/page-header";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Astro Gyani about an online consultation or a Bengaluru appointment.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start with the question"
        description="Use the form, or message on WhatsApp. Consultations are confirmed personally."
      />
      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-border bg-card/60 p-6">
            <h2 className="font-display text-3xl">Location</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.location}. Offline consultations are by appointment. Online consultations are
              available elsewhere.
            </p>
          </article>
          <article className="rounded-2xl border border-border bg-card/60 p-6">
            <h2 className="font-display text-3xl">Email</h2>
            {siteConfig.email ? (
              <a className="mt-3 inline-block text-sm text-primary" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                An email address will be listed here once it is added to the site configuration.
              </p>
            )}
          </article>
          <article className="rounded-2xl border border-border bg-card/60 p-6">
            <h2 className="font-display text-3xl">WhatsApp</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Message either number to ask about a time.
            </p>
            <div className="mt-5 space-y-3">
              {siteConfig.whatsappNumbers.map((contact) => (
                <WhatsAppButton key={contact.digits} digits={contact.digits} className="w-full">
                  {contact.label}
                </WhatsAppButton>
              ))}
            </div>
          </article>
        </div>
      </Section>
      <ConsultationRequest />
    </>
  );
}
