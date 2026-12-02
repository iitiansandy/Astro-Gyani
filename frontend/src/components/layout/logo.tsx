import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-full">
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-full border border-primary/50 text-primary"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
          <path d="M14.2 4.4a7.2 7.2 0 1 0 5.4 12.2 6 6 0 1 1-5.4-12.2Z" />
        </svg>
      </span>
      <span className="font-display text-[1.65rem] leading-none tracking-wide text-foreground">
        {siteConfig.name}
      </span>
    </Link>
  );
}
