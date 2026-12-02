import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ServiceIcon } from "@/components/services/service-icon";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card/70 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="mb-5 flex size-11 items-center justify-center rounded-full border border-primary/30 text-primary">
        <ServiceIcon name={service.icon} className="size-5" />
      </div>
      <h3 className="font-display text-3xl text-foreground">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
      <Link
        href={service.href}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"
      >
        Learn More
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
    </article>
  );
}
