"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

interface AnimatedHeroContentProps {
  badge?: string;
  title: string;
  subtitle?: string;
}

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
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const subtitleVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.1 } },
};

/**
 * Animated badge + word-by-word heading reveal + fade-up subtitle, with a
 * soft floating glow behind the block -- used only when PageHero is given
 * `animated` (currently just the About page hero). Runs on mount (the hero
 * is already in view at load) rather than whileInView.
 */
export function AnimatedHeroContent({ badge, title, subtitle }: AnimatedHeroContentProps) {
  const reduced = useReducedMotion() ?? false;
  const words = title.split(" ");

  if (reduced) {
    return (
      <>
        {badge && (
          <span className="inline-block font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 border border-brand-blue/25 rounded-full px-4 py-1.5 mb-6">
            // {badge}
          </span>
        )}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-brand-ink uppercase tracking-tighter leading-none mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="font-mono text-lg text-brand-ink/70 max-w-3xl leading-relaxed">{subtitle}</p>
        )}
      </>
    );
  }

  return (
    <div className="relative">
      <div className="hero-ambient-glow absolute -z-10" aria-hidden="true" />
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        {badge && (
          <motion.span
            variants={badgeVariants}
            className="inline-block font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 border border-brand-blue/25 rounded-full px-4 py-1.5 mb-6"
          >
            // {badge}
          </motion.span>
        )}
        <motion.h1
          variants={headingGroupVariants}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-brand-ink uppercase tracking-tighter leading-none mb-6"
        >
          {words.map((word, i) => (
            <motion.span key={`${i}-${word}`} variants={wordVariants} className="inline-block">
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </motion.h1>
        {subtitle && (
          <motion.p variants={subtitleVariants} className="font-mono text-lg text-brand-ink/70 max-w-3xl leading-relaxed">
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
