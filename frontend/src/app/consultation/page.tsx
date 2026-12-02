import { ConsultationOptions } from "@/components/consultation/consultation-options";
import { ConsultationRequest } from "@/components/forms/consultation-request";
import { PageHeader } from "@/components/layout/page-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Book a Consultation",
  description:
    "Request an online Vedic astrology consultation or a Bengaluru appointment.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Consultation"
        title="Book a Consultation"
        description="Online conversations, and offline consultations in Bengaluru by appointment."
      />
      <ConsultationOptions />
      <ConsultationRequest />
    </>
  );
}
