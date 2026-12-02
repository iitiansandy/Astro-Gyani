import { siteConfig } from "@/config/site";

export function JsonLd() {
  const data: {
    "@context": string;
    "@type": string;
    name: string;
    description: string;
    url: string;
    areaServed: { "@type": string; name: string };
    address: { "@type": string; addressLocality: string; addressCountry: string };
    email?: string;
    telephone?: string;
  } = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: {
      "@type": "City",
      name: siteConfig.location,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
      addressCountry: "IN",
    },
  };

  if (siteConfig.email) {
    data.email = siteConfig.email;
  }

  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (digits.length >= 8) {
    data.telephone = `+${digits}`;
  }

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
