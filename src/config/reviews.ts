// Add real customer reviews here ONLY with the customer's permission.
// While this list is empty the site shows no testimonials and never invents any.
export type Review = {
  name: string;
  area?: string;
  /** Where the review was left, e.g. "Google" or "WhatsApp". */
  source?: string;
  text: { en: string; ms: string };
};

export const reviews: Review[] = [];
