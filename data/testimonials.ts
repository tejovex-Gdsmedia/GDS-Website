export interface Testimonial {
  quote: string;
  name?: string;
  role?: string;
  business?: string;
  city?: string;
  /** Optional client photo path (e.g. /images/testimonials/name.jpg). */
  photo?: string;
  /** 1-5. Renders as a star row on the card when set. */
  rating?: number;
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
  {
    name: "Dr. Akshay Bagade",
    business: "Facematic Global Institute — Aesthetics Training Academy",
    quote:
      "GDS Media has been instrumental in growing our institute's reach. Their Meta lead-gen campaigns consistently bring in qualified doctors and professionals for our Fellowship and Diploma programs. They also handle our SEO, Google Business Profile, and social content — everything is managed professionally under one roof.",
    rating: 5,
    approved: true,
  },
  {
    name: "The Watch Store",
    business: "Premium Watch Retailer, Mira Road",
    quote:
      "GDS set up our WhatsApp AI chatbot, runs our Meta shopping ads, and handles our local SEO every week. Our customer response time went from hours to seconds, and our online enquiries have grown significantly. Great team, great execution.",
    rating: 5,
    approved: true,
  },
  {
    name: "Dr. Brijesh Dube",
    business: "Laparoscopic, Hernia, Bariatric & Robotic Surgeon — Mira Road, Mumbai",
    quote:
      "GDS conducted a thorough SEO audit of my website and laid out a clear roadmap for improvement. Their structured approach and attention to detail gave me full confidence in the process. I now have a proper digital presence that reflects my practice professionally.",
    rating: 5,
    approved: true,
  },
];
