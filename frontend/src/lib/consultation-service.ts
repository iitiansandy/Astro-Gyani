import type { ConsultationRequest } from "@/lib/validation";

export const consultationSuccessMessage =
  "Thank you. Your consultation request has been received. We will contact you shortly to confirm the details.";

export const consultationSavedNotice =
  "Your request has been saved. We will contact you to confirm the details. This does not reserve the time by itself.";

export type ConsultationSubmission = {
  ok: true;
  persisted: true;
  message: string;
  notice: string;
};

export async function submitConsultationRequest(
  request: ConsultationRequest,
): Promise<ConsultationSubmission> {
  const response = await fetch("/api/consultation-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Consultation request was not saved.");
  }

  const body = (await response.json()) as { id?: string };
  if (!body.id) {
    throw new Error("Consultation request was not saved.");
  }

  return {
    ok: true,
    persisted: true,
    message: consultationSuccessMessage,
    notice: consultationSavedNotice,
  };
}
