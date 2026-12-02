"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { controlClass, describedBy, Field } from "@/components/forms/field";
import { validateKundali, type KundaliErrors, type KundaliFormValues } from "@/lib/validation";

const emptyValues: KundaliFormValues = {
  name: "",
  birthDate: "",
  birthTime: "",
  birthPlace: "",
};

export function KundaliForm() {
  const [values, setValues] = useState<KundaliFormValues>(emptyValues);
  const [errors, setErrors] = useState<KundaliErrors>({});
  const [acknowledged, setAcknowledged] = useState(false);

  function update<K extends keyof KundaliFormValues>(key: K, value: KundaliFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setAcknowledged(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateKundali(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = (Object.keys(nextErrors) as Array<keyof KundaliErrors>).find((key) => nextErrors[key]);
      if (first) {
        document.getElementById(first)?.focus();
      }
      setAcknowledged(false);
      return;
    }

    setAcknowledged(true);
  }

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={controlClass}
          value={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("name", errors.name)}
          onChange={(event) => update("name", event.target.value)}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="birthDate" label="Date of birth" error={errors.birthDate}>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            className={controlClass}
            value={values.birthDate}
            aria-invalid={Boolean(errors.birthDate)}
            aria-describedby={describedBy("birthDate", errors.birthDate)}
            onChange={(event) => update("birthDate", event.target.value)}
          />
        </Field>
        <Field
          id="birthTime"
          label="Time of birth"
          error={errors.birthTime}
          hint="Optional for now. An exact time will matter once chart calculation is available."
        >
          <input
            id="birthTime"
            name="birthTime"
            type="time"
            className={controlClass}
            value={values.birthTime}
            aria-invalid={Boolean(errors.birthTime)}
            aria-describedby={describedBy(
              "birthTime",
              errors.birthTime,
              "Optional for now. An exact time will matter once chart calculation is available.",
            )}
            onChange={(event) => update("birthTime", event.target.value)}
          />
        </Field>
      </div>
      <Field id="birthPlace" label="Place of birth" error={errors.birthPlace}>
        <input
          id="birthPlace"
          name="birthPlace"
          autoComplete="address-level2"
          className={controlClass}
          value={values.birthPlace}
          aria-invalid={Boolean(errors.birthPlace)}
          aria-describedby={describedBy("birthPlace", errors.birthPlace)}
          onChange={(event) => update("birthPlace", event.target.value)}
        />
      </Field>
      {acknowledged ? (
        <div className="rounded-xl border border-primary/30 bg-background/40 p-4" role="status">
          <p className="text-sm leading-relaxed text-foreground">
            The birth-chart calculation is not available in this version. No Kundali was generated, and these
            details were not saved.
          </p>
        </div>
      ) : null}
      <Button type="submit" className="h-12 w-full rounded-full px-6 text-base sm:w-auto">
        Generate Free Kundali
      </Button>
      <p className="text-sm leading-relaxed text-muted-foreground">
        The full calculation engine will be added in a later phase. This form does not produce planetary
        positions, houses, Rashi, or Nakshatra.
      </p>
    </form>
  );
}
