"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const leftVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

const rightVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE, delay: 0.15 } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const dividerVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: EASE, delay: 0.25 } },
};

/**
 * Mission statement + Core Principles block (About page only): the text
 * column slides in from the left, the principles card from the right
 * (alternating slide-in), the card's divider draws in left-to-right, and
 * its list rows stagger in afterwards. All text is unchanged from the
 * original markup.
 */
export function MissionSection() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="py-32 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-28">
        <motion.div
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={leftVariants}
          className="md:col-span-7"
        >
          <span className="font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 rounded-full border border-brand-blue/20 inline-block px-3 py-1 mb-6">
            // MISSION STATEMENT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-brand-ink uppercase tracking-tight mb-6 leading-tight">
            Making AI Marketing Accessible & Affordable for Every Indian MSME
          </h2>
          <p className="font-mono text-brand-ink/70 text-sm sm:text-base leading-relaxed mb-6">
            Traditional advertising agencies are built for large enterprises with multi-crore budgets and months of production time. For most Indian business owners — in healthcare, real estate, retail, or hospitality — that model simply doesn&apos;t work.
          </p>
          <p className="font-mono text-brand-ink/70 text-sm sm:text-base leading-relaxed">
            GDS Media was founded to bridge this gap. By combining cutting-edge AI creative tools with rigorous marketing strategy and automated sales funnels, we deliver premium agency results at a fraction of traditional shoot costs.
          </p>
        </motion.div>
        <motion.div
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={rightVariants}
          className="md:col-span-5 rounded-lg border border-brand-blue/20 bg-brand-surface/40 shadow-soft-sm p-8 sm:p-10"
        >
          <h3 className="font-display text-xl font-black text-brand-blue uppercase tracking-wider mb-6 pb-3 relative">
            // Core Principles
            <motion.span
              aria-hidden="true"
              variants={reduced ? undefined : dividerVariants}
              style={{ transformOrigin: "left" }}
              className="absolute bottom-0 left-0 w-full h-px bg-brand-blue/20"
            />
          </h3>
          <motion.ul
            variants={reduced ? undefined : listVariants}
            className="space-y-6 font-mono text-xs sm:text-sm text-brand-ink/90"
          >
            <motion.li variants={reduced ? undefined : itemVariants} className="flex items-start gap-4 border-b border-brand-ink/10 pb-4">
              <span className="text-brand-blue font-black text-base">1.</span>
              <span>Strategy before AI: Technology without positioning is just expensive noise.</span>
            </motion.li>
            <motion.li variants={reduced ? undefined : itemVariants} className="flex items-start gap-4 border-b border-brand-ink/10 pb-4">
              <span className="text-brand-blue font-black text-base">2.</span>
              <span>Sales don&apos;t stop at the lead: Instant WhatsApp replies and voice follow-ups close the gap.</span>
            </motion.li>
            <motion.li variants={reduced ? undefined : itemVariants} className="flex items-start gap-4">
              <span className="text-brand-blue font-black text-base">3.</span>
              <span>Radical transparency: No vanity metrics, no hidden fees, clear accountability.</span>
            </motion.li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
