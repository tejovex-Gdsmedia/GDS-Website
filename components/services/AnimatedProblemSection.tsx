"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const headingGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03, delayChildren: 0.05 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.7, ease: EASE, delay: 0.1 } },
};

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

interface AnimatedProblemSectionProps {
  label: string;
  heading: string;
  paragraphs: string[];
}

/**
 * "The Problem We Solve" section on a service page (shared across all 4
 * service pages via ServicePageTemplate). The badge shimmers, the
 * heading reveals word by word, the paragraphs fade up in sequence next
 * to a vertical accent line that draws top-to-bottom, and a soft
 * floating glow sits behind the block. All text comes from props --
 * nothing here is page-specific.
 */
export function AnimatedProblemSection({ label, heading, paragraphs }: AnimatedProblemSectionProps) {
  const reduced = useReducedMotion() ?? false;
  const words = heading.split(" ");

  return (
    <section className="relative py-20 px-4 max-w-4xl mx-auto overflow-hidden">
      {!reduced && <div className="service-ambient-glow absolute -z-10" aria-hidden="true" />}
      <motion.div
        initial={reduced ? undefined : "hidden"}
        whileInView={reduced ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.span
          variants={reduced ? undefined : badgeVariants}
          className="cta-badge-shimmer inline-block font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 border border-brand-blue/25 rounded-full px-4 py-1.5 mb-4"
        >
          // {label}
        </motion.span>
        <motion.h2
          variants={reduced ? undefined : headingGroupVariants}
          className="font-display text-3xl sm:text-4xl font-black text-brand-ink uppercase tracking-tight mb-10"
        >
          {words.map((word, i) => (
            <motion.span key={`${i}-${word}`} variants={reduced ? undefined : wordVariants} className="inline-block">
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </motion.h2>
        <div className="relative pl-6">
          {!reduced && (
            <motion.span
              aria-hidden="true"
              variants={lineVariants}
              style={{ transformOrigin: "top" }}
              className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-gradient-to-b from-brand-blue via-brand-blue/60 to-transparent"
            />
          )}
          <motion.div variants={reduced ? undefined : containerVariants} className="space-y-5">
            {paragraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={reduced ? undefined : paragraphVariants}
                className="text-brand-ink/70 text-base leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
