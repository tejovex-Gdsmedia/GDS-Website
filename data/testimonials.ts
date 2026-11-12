export interface Testimonial {
  quote: string;
  name?: string;
  role?: string;
  business?: string;
  city?: string;
  /** Optional client photo path (e.g. /images/testimonials/name.jpg). */
  photo?: string;
  /** Only entries with approved: true render in the carousel. While none are approved, the section keeps showing the 2 placeholder cards. */
  approved: boolean;
  /** Shows the "Verified Client" badge. Only set this once GDS Media has actually verified the review. */
  verified?: boolean;
}

// TODO: GDS Media to review and set approved: true on the entries below
// once each quote is confirmed for publication. Do not add further
// invented names, quotes, or businesses — see CLAUDE.md.
export const testimonials: Testimonial[] = [
  {
    quote: "[Real client testimonial to be added here — name, business name, city]",
    approved: false,
  },
  {
    quote: "[Real client testimonial to be added here — name, business name, city]",
    approved: false,
  },
  {
    name: "Dr. Brijesh Dube",
    quote:
      "GDS Media has done an excellent job in strengthening our digital presence. Their creative approach, marketing strategies, and understanding of our brand have helped us connect with the right audience. The team is professional, supportive, and committed to delivering quality work. Highly recommended!",
    approved: false,
  },
  {
    name: "TP Hair Studio",
    quote:
      "Our experience with GDS Media has been wonderful. From social media creatives to digital marketing campaigns, their team understands our business needs and brings fresh ideas to the table. Their efforts have helped us improve our brand visibility and reach more potential customers.",
    approved: false,
  },
  {
    name: "The Watch Store",
    quote:
      "GDS Media has been a great digital marketing partner for our brand. Their creative content, strategic campaigns, and consistent support have helped us build a stronger online presence. We appreciate their dedication, professionalism, and attention to detail.",
    approved: false,
  },
];
