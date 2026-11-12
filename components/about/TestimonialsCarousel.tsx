"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { AnimatedTestimonialsGrid } from "@/components/about/AnimatedTestimonialsGrid";

const EASE = [0.22, 1, 0.36, 1] as const;

function QuoteCard({ testimonial, hidden }: { testimonial: Testimonial; hidden?: boolean }) {
  const meta = [testimonial.role, testimonial.business, testimonial.city].filter(Boolean).join(", ");

  return (
    <div
      aria-hidden={hidden}
      className="flex-shrink-0 w-[320px] sm:w-[380px] rounded-md border border-brand-blue/15 bg-brand-surface/40 shadow-soft-sm p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg hover:border-brand-blue/40"
    >
      <div>
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="block font-display text-5xl text-brand-blue/20 leading-none mb-2"
        >
          &ldquo;
        </motion.span>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          className="font-mono text-brand-ink/70 text-sm italic leading-relaxed mb-6"
        >
          &ldquo;{testimonial.quote}&rdquo;
        </motion.p>
      </div>
      <div className="pt-4 border-t border-brand-ink/10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          {testimonial.name && (
            <div className="font-mono text-[10px] font-bold text-brand-ink uppercase truncate">{testimonial.name}</div>
          )}
          {meta && <div className="font-mono text-[10px] text-brand-ink/50 truncate">{meta}</div>}
        </div>
        {testimonial.verified && (
          <span className="font-mono text-[10px] font-bold text-brand-blue uppercase whitespace-nowrap">
            Verified Client
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Renders testimonials from data/testimonials.ts. Only entries with
 * approved: true are shown. While none are approved (today's state,
 * including the 3 pending quotes awaiting review), this stays exactly
 * as the plain two-card grid (AnimatedTestimonialsGrid) -- no carousel
 * over unapproved content. Once entries are marked approved, this
 * switches to an auto-scrolling marquee (duplicated track, CSS
 * transform loop, paused on hover) with a card hover lift/glow, a
 * fade-in quote, and animated quote marks.
 */
export function TestimonialsCarousel() {
  const reduced = useReducedMotion() ?? false;
  const approved = testimonials.filter((t) => t.approved && t.quote?.trim());

  if (approved.length === 0) {
    return <AnimatedTestimonialsGrid count={2} />;
  }

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`group/marquee flex gap-8 w-max ${reduced ? "" : "testimonial-marquee"}`}
        style={reduced ? undefined : { animationPlayState: "running" }}
        onMouseEnter={(e) => {
          if (!reduced) e.currentTarget.style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          if (!reduced) e.currentTarget.style.animationPlayState = "running";
        }}
      >
        {approved.map((t, i) => (
          <QuoteCard key={`a-${i}`} testimonial={t} />
        ))}
        {!reduced &&
          approved.map((t, i) => <QuoteCard key={`b-${i}`} testimonial={t} hidden />)}
      </div>
    </div>
  );
}
