function readEnv(name: string) {
  return process.env[name]?.trim() ?? "";
}

const publishedWhatsappNumbers = [
  { label: "+91 70420 72054", digits: "917042072054" },
  { label: "+91 63624 15982", digits: "916362415982" },
] as const;

function formatWhatsappLabel(digits: string) {
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }

  return `+${digits}`;
}

function resolveWhatsappNumbers() {
  const override = readEnv("NEXT_PUBLIC_WHATSAPP_NUMBER").replace(/\D/g, "");

  if (override.length >= 8) {
    return [{ label: formatWhatsappLabel(override), digits: override }];
  }

  return publishedWhatsappNumbers;
}

function resolveSiteUrl() {
  const raw = readEnv("NEXT_PUBLIC_SITE_URL") || "http://localhost:3000";

  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const siteConfig = {
  name: "Astro Gyani",
  title: "Modern Vedic Astrology | Personalized Astrology Consultations",
  description:
    "Personalized Vedic astrology consultations for career, relationships, marriage, finance, numerology and Vastu. Online consultations and Bengaluru appointments.",
  tagline: "Understand Your Stars. Understand Yourself.",
  supporting: "Ancient wisdom. Modern perspective. Personalized guidance.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  location: "Bengaluru",
  email: readEnv("NEXT_PUBLIC_CONTACT_EMAIL"),
  whatsappNumbers: resolveWhatsappNumbers(),
  whatsappNumber: resolveWhatsappNumbers()[0]?.digits ?? "",
  whatsappPrefill: "Hello, I would like to enquire about a consultation.",
  instagramUrl: readEnv("NEXT_PUBLIC_INSTAGRAM_URL"),
  youtubeUrl: readEnv("NEXT_PUBLIC_YOUTUBE_URL"),
} as const;

export function getWhatsappHref(message?: string, digits = siteConfig.whatsappNumber) {
  const resolved = digits.replace(/\D/g, "");
  const text = message || siteConfig.whatsappPrefill;

  if (resolved.length < 8) {
    return null;
  }

  return `https://wa.me/${resolved}?text=${encodeURIComponent(text)}`;
}

export function consultationHref(interest?: string) {
  if (!interest) {
    return "/consultation#request";
  }

  return `/consultation?interest=${encodeURIComponent(interest)}#request`;
}
