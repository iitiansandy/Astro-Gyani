import Link from "next/link";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/layout/logo";
import { getWhatsappHref, siteConfig } from "@/config/site";
import { legalNav, mainNav } from "@/data/navigation";
import { services } from "@/data/services";

function SocialItem({ href, label }: { href: string; label: string }) {
  if (!href) {
    return (
      <span className="text-muted-foreground">
        {label} <span className="text-xs">(placeholder)</span>
      </span>
    );
  }

  return (
    <a href={href} className="text-muted-foreground hover:text-foreground" target="_blank" rel="noopener noreferrer">
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function SiteFooter() {

  return (
    <footer className="border-t border-border bg-card/30">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {siteConfig.supporting} Personalized Vedic astrology consultations online and, by appointment, in{" "}
            {siteConfig.location}.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Navigation</h2>
          <ul className="mt-4 space-y-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/consultation" className="text-sm text-muted-foreground hover:text-foreground">
                Book a Consultation
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={service.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>{siteConfig.location}, by appointment</li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
            {siteConfig.whatsappNumbers.map((contact) => {
              const href = getWhatsappHref(undefined, contact.digits);

              return (
                <li key={contact.digits}>
                  {href ? (
                    <a href={href} className="hover:text-foreground" target="_blank" rel="noopener noreferrer">
                      WhatsApp {contact.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href="/contact" className="hover:text-foreground">
                      WhatsApp
                    </Link>
                  )}
                </li>
              );
            })}
            <li>
              <SocialItem href={siteConfig.instagramUrl} label="Instagram" />
            </li>
            <li>
              <SocialItem href={siteConfig.youtubeUrl} label="YouTube" />
            </li>
            {siteConfig.email ? (
              <li>
                <a className="hover:text-foreground" href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {siteConfig.name}. Astrology is offered as traditional interpretation and personal guidance.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
