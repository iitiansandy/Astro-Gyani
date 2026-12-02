"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  Briefcase,
  Gem,
  Hash,
  Heart,
  Home,
  IndianRupee,
  MapPin,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";
import { CelestialMark } from "@/components/common/celestial-mark";
import { Button } from "@/components/ui/button";
import { controlClass, describedBy, Field } from "@/components/forms/field";
import {
  consultationTypeFromPlan,
  consultationTypeOptions,
  interestOptions,
  isInterest,
  type ConsultationType,
  type Interest,
} from "@/data/consultations";
import { submitConsultationRequest } from "@/lib/consultation-service";
import { cn } from "@/lib/utils";
import {
  todayISODate,
  validateConsultation,
  type ConsultationErrors,
  type ConsultationFormValues,
} from "@/lib/validation";

const emptyValues: ConsultationFormValues = {
  name: "",
  whatsapp: "",
  email: "",
  interest: "",
  consultationType: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

const fieldOrder = [
  "name",
  "whatsapp",
  "email",
  "interest",
  "consultationType",
  "preferredDate",
  "preferredTime",
  "message",
] as const;

const inputClass = `${controlClass} bg-background/75`;

const interestIcons: Record<Interest, LucideIcon> = {
  career: Briefcase,
  marriage: Gem,
  relationship: Heart,
  finance: IndianRupee,
  general: Sparkles,
  numerology: Hash,
  vastu: Home,
};

const consultationTypeCopy: Record<ConsultationType, { icon: LucideIcon; detail: string }> = {
  online: {
    icon: Video,
    detail: "A call, from wherever you are.",
  },
  "bengaluru-offline": {
    icon: MapPin,
    detail: "In person in Bengaluru, by appointment.",
  },
};

type Submission =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string; notice: string }
  | { state: "error"; message: string };

export function ConsultationForm() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");
  const interestParam = searchParams.get("interest") ?? "";
  const [trackedPlan, setTrackedPlan] = useState(plan ?? "");
  const [trackedInterest, setTrackedInterest] = useState(interestParam);
  const [values, setValues] = useState<ConsultationFormValues>(() => ({
    ...emptyValues,
    interest: isInterest(interestParam) ? interestParam : "",
    consultationType: consultationTypeFromPlan(plan),
  }));
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [status, setStatus] = useState<Submission>({ state: "idle" });
  const statusRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status.state === "success") {
      statusRef.current?.focus();
    }
  }, [status]);

  if ((plan ?? "") !== trackedPlan || interestParam !== trackedInterest) {
    setTrackedPlan(plan ?? "");
    setTrackedInterest(interestParam);
    setValues((current) => ({
      ...current,
      interest: isInterest(interestParam) ? interestParam : current.interest,
      consultationType: consultationTypeFromPlan(plan) || current.consultationType,
    }));
  }

  function update<K extends keyof ConsultationFormValues>(key: K, value: ConsultationFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateConsultation(values);

    if (!result.ok) {
      setErrors(result.errors);
      const firstInvalid = fieldOrder.find((field) => result.errors[field]);
      if (firstInvalid) {
        document.getElementById(firstInvalid)?.focus();
      }
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const submission = await submitConsultationRequest(result.value);
      setStatus({ state: "success", message: submission.message, notice: submission.notice });
    } catch {
      setStatus({
        state: "error",
        message: "The request could not be completed. Please try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div className={cardClass} role="status">
        <div className={glowClass} aria-hidden="true" />
        <div className="relative">
          <CelestialMark className="h-16 w-16 text-primary" />
          <h3
            ref={statusRef}
            tabIndex={-1}
            className="mt-5 font-display text-4xl text-foreground outline-none"
          >
            Request noted
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-foreground">{status.message}</p>
          <p className="mt-5 rounded-2xl border border-primary/25 bg-background/40 p-4 text-sm leading-relaxed text-muted-foreground">
            {status.notice}
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-6 h-12 rounded-full px-6"
            onClick={() => {
              setValues(emptyValues);
              setErrors({});
              setStatus({ state: "idle" });
            }}
          >
            Write another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className={cardClass} noValidate onSubmit={handleSubmit}>
      <div className={glowClass} aria-hidden="true" />
      <div className="relative space-y-8">
        <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Your request</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every field helps us reply with a time. Sending this does not reserve it.
            </p>
          </div>
          <CelestialMark className="h-14 w-14 shrink-0 text-primary" />
        </div>

        <FormGroup title="How we can reach you">
          <Field id="name" label="Name" error={errors.name}>
            <input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
              value={values.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name", errors.name)}
              onChange={(event) => update("name", event.target.value)}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp}>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98XXXX XXXX"
                className={inputClass}
                value={values.whatsapp}
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={describedBy("whatsapp", errors.whatsapp)}
                onChange={(event) => update("whatsapp", event.target.value)}
              />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                className={inputClass}
                value={values.email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy("email", errors.email)}
                onChange={(event) => update("email", event.target.value)}
              />
            </Field>
          </div>
        </FormGroup>

        <FormGroup title="What you want to explore">
          <OptionGroup id="interest" legend="Area of interest" error={errors.interest}>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((option) => {
                const Icon = interestIcons[option.value];
                const selected = values.interest === option.value;
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background/50 text-foreground hover:border-primary/50",
                    )}
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={option.value}
                      checked={selected}
                      className="sr-only"
                      aria-invalid={Boolean(errors.interest)}
                      onChange={() => update("interest", option.value)}
                    />
                    <Icon className="size-4" aria-hidden="true" />
                    {option.label}
                  </label>
                );
              })}
            </div>
          </OptionGroup>

          <OptionGroup id="consultationType" legend="Consultation type" error={errors.consultationType}>
            <div className="grid gap-3 sm:grid-cols-2">
              {consultationTypeOptions.map((option) => {
                const copy = consultationTypeCopy[option.value];
                const Icon = copy.icon;
                const selected = values.consultationType === option.value;
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "flex cursor-pointer gap-3 rounded-2xl border p-4 text-left transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
                      selected
                        ? "border-primary bg-primary/10 shadow-[inset_0_0_0_1px_var(--primary)]"
                        : "border-border bg-background/45 hover:border-primary/45",
                    )}
                  >
                    <input
                      type="radio"
                      name="consultationType"
                      value={option.value}
                      checked={selected}
                      className="sr-only"
                      aria-invalid={Boolean(errors.consultationType)}
                      onChange={() => update("consultationType", option.value)}
                    />
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full",
                        selected ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary",
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{option.label}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{copy.detail}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </OptionGroup>
        </FormGroup>

        <FormGroup title="A time that suits you">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="preferredDate" label="Preferred date" error={errors.preferredDate}>
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={todayISODate()}
                className={`${inputClass} scheme-dark`}
                value={values.preferredDate}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={describedBy("preferredDate", errors.preferredDate)}
                onChange={(event) => update("preferredDate", event.target.value)}
              />
            </Field>
            <Field id="preferredTime" label="Preferred time" error={errors.preferredTime}>
              <input
                id="preferredTime"
                name="preferredTime"
                type="time"
                className={`${inputClass} scheme-dark`}
                value={values.preferredTime}
                aria-invalid={Boolean(errors.preferredTime)}
                aria-describedby={describedBy("preferredTime", errors.preferredTime)}
                onChange={(event) => update("preferredTime", event.target.value)}
              />
            </Field>
          </div>
        </FormGroup>

        <FormGroup title="Your question">
          <Field
            id="message"
            label="Message"
            error={errors.message}
            hint="Share the question you would like to explore."
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="For example, a career change, a marriage question, or a decision you are weighing."
              className={`${inputClass} min-h-32 py-3`}
              value={values.message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy("message", errors.message, "Share the question you would like to explore.")}
              onChange={(event) => update("message", event.target.value)}
            />
          </Field>
        </FormGroup>

        {status.state === "error" ? (
          <p className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
            {status.message}
          </p>
        ) : null}

        <div className="border-t border-border/80 pt-6">
          <Button
            type="submit"
            className="h-12 w-full rounded-full px-6 text-base"
            disabled={status.state === "submitting"}
          >
            {status.state === "submitting" ? "Sending…" : "Request Consultation"}
          </Button>
          <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
            We reply before a consultation is confirmed.
          </p>
        </div>
      </div>
    </form>
  );
}

const cardClass =
  "relative overflow-hidden rounded-[1.75rem] border border-primary/30 bg-[linear-gradient(165deg,oklch(0.25_0.04_272)_0%,oklch(0.2_0.03_266)_48%,oklch(0.18_0.028_265)_100%)] p-5 shadow-[0_30px_80px_-36px_oklch(0.8_0.07_85/0.55)] sm:p-7";

const glowClass =
  "pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl";

function FormGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h3 className="font-display text-2xl text-foreground">{title}</h3>
      {children}
    </section>
  );
}

function OptionGroup({
  id,
  legend,
  error,
  children,
}: {
  id: "interest" | "consultationType";
  legend: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      className="space-y-3 outline-none"
      aria-invalid={Boolean(error)}
      aria-describedby={describedBy(id, error)}
    >
      <legend className="text-sm font-medium text-foreground">{legend}</legend>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
