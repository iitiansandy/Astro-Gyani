import { Suspense } from "react";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ConsultationForm } from "@/components/forms/consultation-form";

const steps = [
  {
    icon: MessageCircle,
    title: "Share the question",
    detail: "Tell us who you are, what you want to explore, and a time that suits you.",
  },
  {
    icon: Clock,
    title: "Wait for a reply",
    detail: "We read the request and write back with a time that can actually work.",
  },
  {
    icon: ShieldCheck,
    title: "Then it is confirmed",
    detail: "The consultation is held only after that reply, not when the form is sent.",
  },
];

function FormFallback() {
  return (
    <p className="rounded-[1.75rem] border border-primary/30 bg-card/70 p-6 text-sm text-muted-foreground" role="status">
      Loading the consultation form…
    </p>
  );
}

export function ConsultationRequest() {
  return (
    <section id="request" className="scroll-mt-28 py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Consultation"
              title="Request a consultation"
              description="Share your details and the question you would like to explore. A time is confirmed only after we reply."
            />
            <ol className="mt-8 hidden space-y-3 lg:block">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="flex gap-4 rounded-2xl border border-border/80 bg-card/45 p-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">
                        <span className="mr-2 font-display text-lg text-primary">{index + 1}</span>
                        {step.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{step.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <Suspense fallback={<FormFallback />}>
            <ConsultationForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
