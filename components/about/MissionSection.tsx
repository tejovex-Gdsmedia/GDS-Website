"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const leftContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const badgeVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const headingGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const rightVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE, delay: 0.15 } },
};

const dividerVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: EASE, delay: 0.25 } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const numberPopVariants: Variants = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 16 } },
};

const MISSION_HEADING = "Making AI Marketing Accessible & Affordable for Every Indian MSME";

const PRINCIPLES = [
  "Strategy before AI: Technology without positioning is just expensive noise.",
  "Sales don't stop at the lead: Instant WhatsApp replies and voice follow-ups close the gap.",
  "Radical transparency: No vanity metrics, no hidden fees, clear accountability.",
];

/**
 * Mission statement + Core Principles block (About page only). Left: a
 * shimmering badge, a word-by-word heading reveal, and two paragraphs
 * fading up with a short stagger. Right: the Core Principles card slides
 * in from the right with a rotating gradient border (.gds-engine-glow)
 * and a cursor-following spotlight; its divider draws in, and each
 * numbered principle pops in (spring scale) with a hover highlight. A
 * soft floating glow sits behind the whole section. All text unchanged.
 */
export function MissionSection() {
  const reduced = useReducedMotion() ?? false;
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowBackground = useTransform([mouseX, mouseY], ([x, y]: number[]) =>
    `radial-gradient(300px circle at ${x * 100}% ${y * 100}%, rgba(0,118,163,0.14), transparent 60%)`
  );

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  const words = MISSION_HEADING.split(" ");

  return (
    <section className="relative py-32 px-4 max-w-6xl mx-auto overflow-hidden">
      {!reduced && <div className="mission-ambient-glow absolute -z-10" aria-hidden="true" />}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-28">
        <motion.div
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={leftContainerVariants}
          className="md:col-span-7"
        >
          <motion.span
            variants={reduced ? undefined : badgeVariants}
            className="cta-badge-shimmer font-mono text-xs font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 rounded-full border border-brand-blue/20 inline-block px-3 py-1 mb-6"
          >
            // MISSION STATEMENT
          </motion.span>
          <motion.h2
            variants={reduced ? undefined : headingGroupVariants}
            className="font-display text-3xl sm:text-4xl font-black text-brand-ink uppercase tracking-tight mb-6 leading-tight"
          >
            {words.map((word, i) => (
              <motion.span key={`${i}-${word}`} variants={reduced ? undefined : wordVariants} className="inline-block">
                {word}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </motion.h2>
          <motion.p
            variants={reduced ? undefined : paragraphVariants}
            className="font-mono text-brand-ink/70 text-sm sm:text-base leading-relaxed mb-6"
          >
            Traditional advertising agencies are built for large enterprises with multi-crore budgets and months of production time. For most Indian business owners — in healthcare, real estate, retail, or hospitality — that model simply doesn&apos;t work.
          </motion.p>
          <motion.p
            variants={reduced ? undefined : paragraphVariants}
            className="font-mono text-brand-ink/70 text-sm sm:text-base leading-relaxed"
          >
            GDS Media was founded to bridge this gap. By combining cutting-edge AI creative tools with rigorous marketing strategy and automated sales funnels, we deliver premium agency results at a fraction of traditional shoot costs.
          </motion.p>
        </motion.div>

        <motion.div
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.3 }}
          variants={rightVariants}
          className="md:col-span-5 group relative isolate rounded-lg p-[1px] overflow-hidden"
        >
          {!reduced && <div className="gds-engine-glow" aria-hidden="true" />}
          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative z-10 rounded-[calc(var(--radius-lg)-1px)] bg-brand-surface/40 shadow-soft-sm p-8 sm:p-10 overflow-hidden"
          >
            {!reduced && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: glowBackground }}
              />
            )}
            <h3 className="relative font-display text-xl font-black text-brand-blue uppercase tracking-wider mb-6 pb-3">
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
              className="relative space-y-6 font-mono text-xs sm:text-sm text-brand-ink/90"
            >
              {PRINCIPLES.map((text, i) => (
                <motion.li
                  key={text}
                  variants={reduced ? undefined : rowVariants}
                  className={`group/row relative flex items-start gap-4 ${
                    i < PRINCIPLES.length - 1 ? "border-b border-brand-ink/10 pb-4" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-brand-blue/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
                  />
                  <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                    <motion.span
                      variants={reduced ? undefined : numberPopVariants}
                      className="text-brand-blue font-black text-base"
                    >
                      {i + 1}.
                    </motion.span>
                    <span>{text}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
