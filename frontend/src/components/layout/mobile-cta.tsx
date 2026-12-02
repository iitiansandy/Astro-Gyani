"use client";

import { usePathname } from "next/navigation";
import { CtaLink } from "@/components/common/cta-link";

const hiddenOn = new Set(["/consultation", "/contact", "/kundali"]);

export function MobileCta() {
  const pathname = usePathname();

  if (hiddenOn.has(pathname)) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <CtaLink href="/consultation" className="w-full">
        Book Consultation
      </CtaLink>
    </div>
  );
}
