import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({
          variant: variant === "primary" ? "default" : "outline",
          size: "lg",
        }),
        "h-12 rounded-full px-6 text-base",
        className,
      )}
    >
      {children}
    </Link>
  );
}
