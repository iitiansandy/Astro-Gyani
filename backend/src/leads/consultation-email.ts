import type { CreateConsultationRequestDto } from "./create-consultation-request.dto";

const interestLabels: Record<CreateConsultationRequestDto["interest"], string> = {
  career: "Career",
  marriage: "Marriage",
  relationship: "Relationship",
  finance: "Finance",
  general: "General",
  numerology: "Numerology",
  vastu: "Vastu",
};

const consultationTypeLabels: Record<CreateConsultationRequestDto["consultationType"], string> = {
  online: "Online",
  "bengaluru-offline": "Bengaluru Offline",
};

export const consultationNotifyEmail =
  process.env.NOTIFY_EMAIL?.trim() || "sandeep.sid.kumar10@gmail.com";

export type ConsultationEmailResult = "sent" | "activation-required";

export async function sendConsultationEmail(
  input: CreateConsultationRequestDto,
  id: string,
): Promise<ConsultationEmailResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(consultationNotifyEmail)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: process.env.FRONTEND_ORIGIN?.trim() || "http://localhost:3000",
          Referer: `${process.env.FRONTEND_ORIGIN?.trim() || "http://localhost:3000"}/consultation`,
        },
        body: JSON.stringify({
          _subject: `New consultation request from ${input.name.trim()}`,
          _template: "table",
          _captcha: "false",
          _replyto: input.email.trim(),
          name: input.name.trim(),
          email: input.email.trim(),
          whatsapp: input.whatsapp,
          interest: interestLabels[input.interest],
          consultationType: consultationTypeLabels[input.consultationType],
          preferredDate: input.preferredDate,
          preferredTime: input.preferredTime,
          message: input.message.trim(),
          requestId: id,
        }),
        signal: controller.signal,
      },
    );
    const body = (await response.json()) as { success?: string | boolean; message?: string };
    const success = body.success === true || body.success === "true";

    if (success) {
      return "sent";
    }

    if (/activation/i.test(body.message ?? "")) {
      return "activation-required";
    }

    throw new Error(body.message || "The consultation email was not accepted.");
  } finally {
    clearTimeout(timeout);
  }
}
