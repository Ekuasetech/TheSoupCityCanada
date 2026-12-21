/**
 * Client testimonials.
 *
 * ⚠️  Add ONLY genuine testimonials supplied by the owner, with the customer's
 * permission. The testimonials section stays hidden while this list is empty.
 */
export interface Testimonial {
  id: string;
  quote: { en: string; fr?: string };
  /** As the client agreed to be credited, e.g. "Amara O." */
  name: string;
  /** e.g. { en: "Birthday catering, Toronto", fr: "Traiteur d'anniversaire, Toronto" } */
  context?: { en: string; fr?: string };
}

export const testimonials: Testimonial[] = [];
