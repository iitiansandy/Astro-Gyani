export const credentialNote =
  "Degrees and software experience are a separate academic and professional background. They are not a claim that those qualifications scientifically validate astrology.";

export const credentials = [
  { value: "3+ Years", label: "Vedic Astrology Experience" },
  { value: "2,000+", label: "Successful Consultations" },
  { value: "4+ Years", label: "Software Engineering Experience" },
  { value: "M.Tech.", label: "IIT Roorkee" },
  { value: "M.Sc.", label: "NIT Calicut" },
  { value: "Bengaluru", label: "Online + Offline" },
] as const;

export const consultationSteps = [
  {
    title: "Share your details",
    text: "Provide your date, time and place of birth along with the question you'd like to explore.",
  },
  {
    title: "We analyse your chart",
    text: "Your chart is examined based on the selected consultation area.",
  },
  {
    title: "Let's talk",
    text: "Discuss the interpretation, ask questions and receive personalized guidance.",
  },
] as const;

export const processFlow = ["Birth Details", "Chart Analysis", "Consultation"] as const;

export const principles = [
  {
    title: "Clear language",
    text: "Interpretations are explained in plain words, without unnecessary jargon.",
  },
  {
    title: "Personalized conversations",
    text: "The chart is discussed in the context of your question, not as a generic script.",
  },
  {
    title: "Guidance, not fear",
    text: "The conversation is meant to support reflection. It is not used to alarm or pressure you.",
  },
] as const;

export const approachNote =
  "Astrology can offer a framework for reflection and traditional interpretation. The goal is to make the experience personal, understandable and respectful of each individual's circumstances.";

export const technologyFlow = [
  "Birth Details",
  "Chart Calculations",
  "Human Interpretation",
  "Consultation",
] as const;

export const technologyText =
  "Technology can help make astrology more accessible. The long-term vision is to combine accurate computational chart generation with human interpretation and conversation.";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
};

export const testimonials: readonly Testimonial[] = [];
