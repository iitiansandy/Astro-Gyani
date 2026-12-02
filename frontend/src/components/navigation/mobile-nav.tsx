"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CtaLink } from "@/components/common/cta-link";
import { isActivePath, mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState(pathname);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  if (pathname !== activePath) {
    setActivePath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border text-foreground lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-labelledby={titleId}
        className="nav-dialog"
        onClose={() => setOpen(false)}
      >
        <div className="flex h-full flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6">
          <div className="flex items-center justify-between">
            <p id={titleId} className="font-display text-2xl">
              Menu
            </p>
            <button
              type="button"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-border"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8">
            <ul className="space-y-1">
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-xl px-3 py-3 text-lg text-muted-foreground",
                        active && "bg-card text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <CtaLink href="/consultation" className="mt-auto w-full">
            Book a Consultation
          </CtaLink>
        </div>
      </dialog>
    </>
  );
}
