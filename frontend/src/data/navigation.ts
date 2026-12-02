export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/kundali", label: "Free Kundali" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const legalNav = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

export const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/kundali",
  "/numerology",
  "/vastu",
  "/consultation",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
  "/disclaimer",
] as const;

export function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
