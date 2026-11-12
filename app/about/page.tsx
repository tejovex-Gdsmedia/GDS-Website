import { Metadata } from "next";
import { getRoute } from "@/lib/routes";
import { buildMetadata } from "@/lib/metadata";
import { PageHero, CtaSection } from "@/components/ui/shared";
import { JsonLd } from "@/components/schema/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import Revealable from "@/components/animations/Revealable";
import { MissionSection } from "@/components/about/MissionSection";
import { AnimatedExpertiseGrid } from "@/components/about/AnimatedExpertiseGrid";
import { AnimatedTestimonialsGrid } from "@/components/about/AnimatedTestimonialsGrid";

const routeConfig = getRoute("/about")!;
export const metadata: Metadata = buildMetadata(routeConfig);

const HOME_FAQS = [
  {
    question: "What is the GDS Lead-to-Sale Engine?",
    answer: "It is an end-to-end connected system that takes your business from Brand Blueprint → AI Ad Creative → Meta & Google Ads → Instant WhatsApp Reply → AI Voice Follow-Up → Closed Sales. No disconnected agencies."
  },
  {
    question: "How do AI ad films compare to traditional shoots?",
    answer: "Cinematic AI ad films deliver Hollywood-grade visuals and storytelling at a fraction of traditional shoot costs, without crew rentals, set delays or logistics overhead."
  },
  {
    question: "How fast can we launch our first campaign?",
    answer: "TODO: confirm with GDS Media. Typically campaigns are planned and launched within 7–10 days of completing the Brand Blueprint."
  },
  {
    question: "Do you work with businesses outside major metros?",
    answer: "Yes, we work with MSMEs, clinics, salons, real estate, and retail businesses across India, with remote strategy and execution available nationwide."
  },
];

export default function AboutPage() {
  return (
    <div>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
      ])} />

      <PageHero
        title="About GDS Media"
        subtitle="We combine AI specialists, content strategists and performance marketers to help businesses compete and win."
        badge="Our Mission & Team"
        breadcrumbs={[{ label: "About", href: "/about" }]}
        videoSrc="/videos/about-hero.mp4"
        animated
      />

      <MissionSection />

      <Revealable>
        <section className="border-t border-brand-blue/15 pt-28">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full border border-brand-blue/20">
              // MULTIDISCIPLINARY EXPERTISE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black text-brand-ink uppercase tracking-tighter mt-4 mb-4">
              The GDS Expertise
            </h2>
            <p className="font-mono text-brand-ink/60 text-base">
              Our multidisciplinary team brings together deep expertise across three critical domains.
            </p>
          </div>

          <AnimatedExpertiseGrid
            items={[
              {
                title: "AI Specialists",
                description: "Prompt engineers, generative video creators, and automation architects building bespoke workflows for your brand.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-full h-full">
                    <rect x="7" y="7" width="10" height="10" rx="1.5" />
                    <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
                    <path
                      strokeLinecap="round"
                      d="M9 3v2M12 3v2M15 3v2M9 19v2M12 19v2M15 19v2M3 9h2M3 12h2M3 15h2M19 9h2M19 12h2M19 15h2"
                    />
                  </svg>
                ),
              },
              {
                title: "Content Strategists",
                description: "Experienced copywriters and storytellers who understand Indian consumer psychology and regional nuances.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-full h-full">
                    <path strokeLinecap="round" d="M12 20h9" />
                    <path strokeLinejoin="round" d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                ),
              },
              {
                title: "Performance Marketers",
                description: "Media buyers and funnel experts obsessed with ROAS, lead quality, and cost-per-acquisition.",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-full h-full">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 15l4-4 3 3 5-6" />
                  </svg>
                ),
              },
            ]}
          />
        </section>
      </Revealable>

      <Revealable>
        <section className="py-32 bg-brand-bg border-t border-brand-blue/15 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <span className="font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full border border-brand-blue/20">
                // SOCIAL PROOF
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-black text-brand-ink uppercase tracking-tighter mt-4 mb-4">
                What Clients Say
              </h2>
              <p className="font-mono text-brand-ink/60 text-sm">Real feedback from business owners who work with GDS Media.</p>
            </div>
            <AnimatedTestimonialsGrid count={2} />
          </div>
        </section>
      </Revealable>

      <CtaSection />
    </div>
  );
}