import { CtaLink } from "@/components/common/cta-link";
import { Logo } from "@/components/layout/logo";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-3">
          <CtaLink href="/consultation" className="hidden lg:inline-flex">
            Book a Consultation
          </CtaLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
