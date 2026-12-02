import { MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getWhatsappHref } from "@/config/site";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  children = "WhatsApp",
  message,
  digits,
  className,
  variant = "secondary",
}: {
  children?: ReactNode;
  message?: string;
  digits?: string;
  className?: string;
  variant?: "primary" | "secondary";
}) {
  const href = getWhatsappHref(message, digits);
  const classes = cn(
    buttonVariants({
      variant: variant === "primary" ? "default" : "outline",
      size: "lg",
    }),
    "h-12 rounded-full px-6 text-base",
    className,
  );

  if (!href) {
    return (
      <Link href="/contact" className={classes} title="WhatsApp will open once a number is added.">
        <MessageCircle aria-hidden="true" />
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
      <MessageCircle aria-hidden="true" />
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
