import {
  isConsultationType,
  isInterest,
  type ConsultationType,
  type Interest,
} from "@/data/consultations";

export type ConsultationField =
  | "name"
  | "whatsapp"
  | "email"
  | "interest"
  | "consultationType"
  | "preferredDate"
  | "preferredTime"
  | "message";

export type ConsultationErrors = Partial<Record<ConsultationField, string>>;

export type ConsultationRequest = {
  name: string;
  whatsapp: string;
  email: string;
  interest: Interest;
  consultationType: ConsultationType;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

export type ConsultationFormValues = {
  name: string;
  whatsapp: string;
  email: string;
  interest: string;
  consultationType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

function localISODate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayISODate() {
  return localISODate();
}

export function validateConsultation(
  input: ConsultationFormValues,
): { ok: true; value: ConsultationRequest } | { ok: false; errors: ConsultationErrors } {
  const errors: ConsultationErrors = {};
  const name = input.name.trim();
  const whatsapp = input.whatsapp.replace(/[\s()-]/g, "");
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^\+?[0-9]{10,15}$/.test(whatsapp)) {
    errors.whatsapp = "Enter a valid phone number with 10 to 15 digits.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!isInterest(input.interest)) {
    errors.interest = "Select an area of interest.";
  }

  if (!isConsultationType(input.consultationType)) {
    errors.consultationType = "Select a consultation type.";
  }

  if (!input.preferredDate) {
    errors.preferredDate = "Choose a preferred date.";
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    errors.preferredDate = "Enter a valid date.";
  } else if (input.preferredDate < todayISODate()) {
    errors.preferredDate = "Choose today or a future date.";
  }

  if (!/^\d{2}:\d{2}$/.test(input.preferredTime)) {
    errors.preferredTime = "Choose a preferred time.";
  }

  if (message.length < 10) {
    errors.message = "Share a short note about your question, at least 10 characters.";
  }

  if (
    errors.name ||
    errors.whatsapp ||
    errors.email ||
    errors.interest ||
    errors.consultationType ||
    errors.preferredDate ||
    errors.preferredTime ||
    errors.message ||
    !isInterest(input.interest) ||
    !isConsultationType(input.consultationType)
  ) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name,
      whatsapp,
      email,
      interest: input.interest,
      consultationType: input.consultationType,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      message,
    },
  };
}

export type KundaliFormValues = {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
};

export type KundaliErrors = Partial<Record<keyof KundaliFormValues, string>>;

export function validateKundali(input: KundaliFormValues): KundaliErrors {
  const errors: KundaliErrors = {};
  const name = input.name.trim();
  const birthPlace = input.birthPlace.trim();

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.birthDate)) {
    errors.birthDate = "Enter a valid date of birth.";
  } else if (input.birthDate > todayISODate()) {
    errors.birthDate = "Date of birth cannot be in the future.";
  } else if (input.birthDate < "1900-01-01") {
    errors.birthDate = "Enter a date of birth from 1900 onwards.";
  }

  if (input.birthTime && !/^\d{2}:\d{2}$/.test(input.birthTime)) {
    errors.birthTime = "Enter a valid time, or leave it blank if you are unsure.";
  }

  if (birthPlace.length < 2) {
    errors.birthPlace = "Enter the place of birth.";
  }

  return errors;
}
