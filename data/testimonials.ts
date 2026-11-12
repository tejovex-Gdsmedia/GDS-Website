export interface Testimonial {
  /** True for an empty slot — no real client quote exists yet. Rendered as the plain "coming soon" placeholder card, never in the animated carousel. */
  placeholder?: boolean;
  quote: string;
  name?: string;
  role?: string;
  business?: string;
  city?: string;
  /** Optional client photo path (e.g. /images/testimonials/name.jpg). */
  photo?: string;
  /** Shows the "Verified Client" badge on the card. Only set this once GDS Media has actually verified the review. */
  verified?: boolean;
}

// TODO: replace with real approved client testimonials (quote, name, business name, city).
// Do not add invented names, quotes, or businesses — see CLAUDE.md.
export const testimonials: Testimonial[] = [
  {
    placeholder: true,
    quote: "[Real client testimonial to be added here — name, business name, city]",
  },
  {
    placeholder: true,
    quote: "[Real client testimonial to be added here — name, business name, city]",
  },
];
