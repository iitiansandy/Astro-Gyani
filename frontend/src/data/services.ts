export const serviceIconNames = [
  "relationships",
  "career",
  "finance",
  "marriage",
  "numerology",
  "vastu",
] as const;

export type ServiceIconName = (typeof serviceIconNames)[number];

export type Service = {
  id: string;
  title: string;
  summary: string;
  paragraphs: readonly string[];
  href: string;
  interest?: string;
  icon: ServiceIconName;
};

export const services: readonly Service[] = [
  {
    id: "relationships",
    title: "Relationships",
    summary:
      "Explore relationship dynamics, compatibility and marriage-related questions through your birth chart.",
    paragraphs: [
      "A relationship consultation looks at the question you bring, then at the parts of the birth chart that are traditionally used to discuss partnership and compatibility.",
      "The conversation is there to make those interpretations understandable. It does not decide a relationship, and it does not rank one person against another.",
    ],
    href: "/services#relationships",
    interest: "relationship",
    icon: "relationships",
  },
  {
    id: "career",
    title: "Career",
    summary:
      "Explore traditional astrological perspectives on career transitions, professional direction and important periods.",
    paragraphs: [
      "Career sessions explore traditional perspectives on professional direction, changes of role, and periods that a chart treats as significant.",
      "The aim is a clearer conversation about the question in front of you. It is not a promise of a job, a promotion, or a particular outcome.",
    ],
    href: "/services#career",
    interest: "career",
    icon: "career",
  },
  {
    id: "finance",
    title: "Finance",
    summary:
      "Explore traditional astrological interpretations related to financial patterns and opportunities.",
    paragraphs: [
      "Financial questions can be discussed through traditional interpretations of patterns and opportunities in a chart.",
      "This is not financial advice, and it should not be treated as a plan for money, investment, or tax.",
    ],
    href: "/services#finance",
    interest: "finance",
    icon: "finance",
  },
  {
    id: "marriage",
    title: "Marriage",
    summary: "Kundali-based relationship and marriage consultation.",
    paragraphs: [
      "A marriage consultation uses the birth chart to discuss compatibility, timing, and the specific questions you want to explore.",
      "The interpretation is offered as guidance in plain language. The decision stays with you.",
    ],
    href: "/services#marriage",
    interest: "marriage",
    icon: "marriage",
  },
  {
    id: "numerology",
    title: "Numerology",
    summary: "Personalized numerology analysis based on your name and date of birth.",
    paragraphs: [
      "A numerology session is a personalized reading based on your name and date of birth.",
      "It is a reflective framework. It is not a score of luck, and it is not a substitute for your own judgment.",
    ],
    href: "/numerology",
    interest: "numerology",
    icon: "numerology",
  },
  {
    id: "vastu",
    title: "Vastu",
    summary: "Practical Vastu-oriented guidance for your home, workspace or property.",
    paragraphs: [
      "Vastu guidance looks at how a home, workspace, or property is laid out and used, and offers practical observations from that tradition.",
      "Suggestions are meant to stay proportionate to the way you live. They are not warnings, and they are not structural, legal, or engineering advice.",
    ],
    href: "/vastu",
    interest: "vastu",
    icon: "vastu",
  },
];

export function getService(id: string) {
  return services.find((service) => service.id === id);
}
