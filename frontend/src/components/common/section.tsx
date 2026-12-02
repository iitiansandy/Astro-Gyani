import type { ReactNode } from "react";
import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  tone = "plain",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "plain" | "muted";
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-16 md:py-24", tone === "muted" && "bg-card/35", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
