export const interestOptions = [
  { value: "career", label: "Career" },
  { value: "marriage", label: "Marriage" },
  { value: "relationship", label: "Relationship" },
  { value: "finance", label: "Finance" },
  { value: "general", label: "General" },
  { value: "numerology", label: "Numerology" },
  { value: "vastu", label: "Vastu" },
] as const;

export const consultationTypeOptions = [
  { value: "online", label: "Online" },
  { value: "bengaluru-offline", label: "Bengaluru Offline" },
] as const;

export type Interest = (typeof interestOptions)[number]["value"];
export type ConsultationType = (typeof consultationTypeOptions)[number]["value"];
export type ConsultationPlanId = "quick" | "detailed" | "offline";

export type ConsultationPlan = {
  id: ConsultationPlanId;
  name: string;
  duration: string;
  description: string;
  price: string;
  cta: string;
  href: string;
  emphasized?: boolean;
};

export const consultationPlans: readonly ConsultationPlan[] = [
  {
    id: "quick",
    name: "Quick Consultation",
    duration: "30 minutes",
    description: "For one focused question.",
    price: "₹499",
    cta: "Book Now",
    href: "/consultation?plan=quick#request",
  },
  {
    id: "detailed",
    name: "Detailed Consultation",
    duration: "60 minutes",
    description:
      "For deeper discussion of career, relationships, marriage or other major life questions.",
    price: "₹999",
    cta: "Book Now",
    href: "/consultation?plan=detailed#request",
    emphasized: true,
  },
  {
    id: "offline",
    name: "Offline Consultation",
    duration: "Bengaluru",
    description: "Face-to-face consultation by appointment.",
    price: "₹1,999",
    cta: "Enquire",
    href: "/consultation?plan=offline#request",
  },
];

export function isInterest(value: string): value is Interest {
  return interestOptions.some((option) => option.value === value);
}

export function isConsultationType(value: string): value is ConsultationType {
  return consultationTypeOptions.some((option) => option.value === value);
}

export function consultationTypeFromPlan(plan: string | null): ConsultationType | "" {
  if (plan === "offline") {
    return "bengaluru-offline";
  }

  if (plan === "quick" || plan === "detailed") {
    return "online";
  }

  return "";
}
