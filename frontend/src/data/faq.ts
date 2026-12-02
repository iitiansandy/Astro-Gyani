export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: readonly FaqItem[] = [
  {
    id: "birth-time",
    question: "Do I need an exact birth time?",
    answer:
      "An exact birth time is helpful because it is used for the ascendant and the house positions. If you know only an approximate time, share that and say so. Some questions can still be discussed. Where the time would change the interpretation, that limitation will be explained.",
  },
  {
    id: "online",
    question: "Do you provide online consultations?",
    answer: "Yes. Consultations are available online.",
  },
  {
    id: "offline",
    question: "Do you provide offline consultations?",
    answer: "Yes. Offline consultations are available in Bengaluru, by appointment.",
  },
  {
    id: "information",
    question: "What information do I need?",
    answer:
      "Your name, date of birth, time of birth, place of birth, and the question you want to explore. A WhatsApp number and email are used to confirm the consultation.",
  },
  {
    id: "duration",
    question: "How long is a consultation?",
    answer:
      "A quick consultation is 30 minutes and is suited to one focused question. A detailed consultation is 60 minutes for a broader discussion. Offline consultations in Bengaluru are arranged by appointment.",
  },
  {
    id: "career",
    question: "Can I ask about career?",
    answer:
      "Yes. Career conversations explore traditional astrological perspectives on professional direction, transitions, and significant periods.",
  },
  {
    id: "marriage",
    question: "Can I ask about marriage or relationships?",
    answer:
      "Yes. These conversations can look at relationship dynamics, compatibility, and marriage-related questions through the birth chart.",
  },
  {
    id: "remedies",
    question: "Do you provide remedies?",
    answer:
      "A traditional remedy may be mentioned as cultural context. It is not a guarantee of a result, and it is not medical, legal, or financial advice. You decide what, if anything, you want to do with it.",
  },
  {
    id: "reschedule",
    question: "Can I reschedule?",
    answer:
      "Yes. Send a message as early as you can if the time no longer works, and another slot can be arranged.",
  },
];
