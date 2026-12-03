"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

interface ServiceListItem {
  title: string;
  description: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
};

const checkWrapperVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: [1, 1.18, 1],
    transition: {
      opacity: { duration: 0.2 },
      scale: { duration: 0.4, delay: 0.3, ease: "easeOut" },
    },
  },
};

const checkPathVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 0.35, ease: "easeInOut" } },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: EASE } },
};

/**
 * "Why GDS Media" list (shared across all 4 service pages). A vertical
 * line runs behind the row of check-icon nodes and fills in as the
 * section scrolls into view; each row's check mark draws on then
 * pulses, rows reveal staggered from the left, and each row highlights
 * + gets a sliding-in arrow on hover. Text comes entirely from props.
 */
export function AnimatedWhyUsList({ items }: { items: ServiceListItem[] }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      variants={listVariants}
      className="relative"
    >
      {!reduced && (
        <motion.span
          aria-hidden="true"
          variants={lineVariants}
          style={{ transformOrigin: "top" }}
          className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-brand-blue/40 via-brand-blue/20 to-transparent"
        />
      )}
      <div className="space-y-5">
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={reduced ? undefined : rowVariants}
            className="group/row relative flex items-start gap-4 rounded-md px-2 py-2 -mx-2 transition-colors duration-300 hover:bg-brand-blue/5"
          >
            <motion.span
              variants={reduced ? undefined : checkWrapperVariants}
              className="relative z-10 flex-shrink-0 w-6 h-6 mt-0.5 flex items-center justify-center bg-brand-bg rounded-full border border-brand-blue/25 text-brand-blue"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <motion.path
                  variants={reduced ? undefined : checkPathVariants}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.span>
            <div className="flex-1 transition-transform duration-300 group-hover/row:translate-x-1">
              <h3 className="font-display text-base font-bold text-brand-ink mb-1">{item.title}</h3>
              <p className="text-brand-ink/70 text-sm leading-relaxed">{item.description}</p>
            </div>
            <span
              aria-hidden="true"
              className="flex-shrink-0 self-center text-brand-blue text-sm opacity-0 -translate-x-2 transition-all duration-300 group-hover/row:opacity-100 group-hover/row:translate-x-0"
            >
              →
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
