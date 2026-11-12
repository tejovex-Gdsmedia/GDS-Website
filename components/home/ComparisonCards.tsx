"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const TRADITIONAL_ITEMS = [
  "High production budgets and multi-week shoot schedules.",
  "Disconnected teams (creative agency doesn't talk to the media buyer).",
  "Leads arrive, sit for hours, and go cold before anyone calls them.",
  "Vanity metrics (likes & impressions) instead of closed sales.",
];

const PIPELINE_STEPS = ["Brand", "Ad", "Lead", "WhatsApp", "Voice Call", "Sale"];

const EASE = [0.22, 1, 0.36, 1] as const;

const leftCardVariants: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

const rightCardVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE, delay: 0.15 } },
};

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const xIconVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    x: [0, -3, 3, -2, 2, 0],
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const checkWrapperVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: [1, 1.18, 1],
    transition: {
      opacity: { duration: 0.2 },
      scale: { duration: 0.4, delay: 0.45, ease: "easeOut" },
    },
  },
};

const checkPathVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 0.4, ease: "easeInOut" } },
};

const pipelineContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const pipelineChipVariants: Variants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
};

const pipelineBeamVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.3, ease: EASE } },
};

function XMark() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.span
      variants={shouldReduceMotion ? undefined : xIconVariants}
      className="text-red-400 font-black text-lg flex-shrink-0"
    >
      ✕
    </motion.span>
  );
}

function CheckMark() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.span
      variants={shouldReduceMotion ? undefined : checkWrapperVariants}
      className="text-brand-blue flex-shrink-0 inline-flex"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px]">
        <motion.path
          d="M4 12.5 9.5 18 20 6"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={shouldReduceMotion ? undefined : checkPathVariants}
        />
      </svg>
    </motion.span>
  );
}

function PipelineFlow() {
  return (
    <motion.span
      variants={pipelineContainerVariants}
      className="inline-flex flex-wrap items-center gap-1.5 align-middle"
    >
      {PIPELINE_STEPS.map((step, i) => (
        <span key={step} className="inline-flex items-center gap-1.5">
          <motion.span variants={pipelineChipVariants}>{step}</motion.span>
          {i < PIPELINE_STEPS.length - 1 && (
            <motion.span
              aria-hidden="true"
              variants={pipelineBeamVariants}
              style={{ transformOrigin: "left" }}
              className="inline-block w-3.5 h-[2px] bg-brand-blue/50 rounded-full"
            />
          )}
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Traditional Agencies vs. GDS Lead-to-Sale Engine comparison grid. Cards
 * slide in from opposite sides with a stagger, each row reveals in
 * sequence (framer-motion variant propagation, transform + opacity only),
 * the X marks fade in with a small shake, the checkmarks draw on (SVG
 * pathLength -- the one deliberate exception to transform/opacity, needed
 * for the explicitly-requested "draw-on checkmark" look) then pulse, and
 * the pipeline sentence in the GDS card renders its steps as chips joined
 * by beams that draw in left-to-right. The GDS card gets an ambient
 * rotating gradient glow ring (see .gds-engine-glow in globals.css --
 * transform + opacity only); the Traditional card stays plain. All text
 * is unchanged from the original markup.
 */
export function ComparisonCards() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <motion.div
        initial={shouldReduceMotion ? undefined : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3 }}
        variants={leftCardVariants}
        className="rounded-lg border border-red-500/25 bg-red-950/10 shadow-soft-sm p-10"
      >
        <h3 className="font-display text-2xl font-black text-red-400 uppercase mb-8 border-b border-red-500/20 pb-4">
          [X] Traditional Agencies
        </h3>
        <motion.ul
          variants={shouldReduceMotion ? undefined : listVariants}
          className="space-y-6 font-mono text-sm text-brand-ink/80"
        >
          {TRADITIONAL_ITEMS.map((text, i) => (
            <motion.li
              key={text}
              variants={shouldReduceMotion ? undefined : rowVariants}
              className={`group/row relative flex items-start gap-4 pb-4 ${
                i < TRADITIONAL_ITEMS.length - 1 ? "border-b border-red-500/10" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-red-500/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
              />
              <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                <XMark />
                <span>{text}</span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? undefined : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3 }}
        variants={rightCardVariants}
        className="group relative isolate rounded-lg p-[1px] overflow-hidden"
      >
        <div className="gds-engine-glow" aria-hidden="true" />
        <div className="relative z-10 rounded-[calc(var(--radius-lg)-1px)] border border-brand-blue/50 bg-brand-blue/5 shadow-soft-sm p-10">
          <h3 className="font-display text-2xl font-black text-brand-blue uppercase mb-8 border-b border-brand-blue/25 pb-4">
            [✓] GDS Lead-to-Sale Engine
          </h3>
          <motion.ul
            variants={shouldReduceMotion ? undefined : listVariants}
            className="space-y-6 font-mono text-sm text-brand-ink/90"
          >
            <motion.li
              variants={shouldReduceMotion ? undefined : rowVariants}
              className="group/row relative flex items-start gap-4 border-b border-brand-blue/20 pb-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-brand-blue/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
              />
              <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                <CheckMark />
                <span>Cinematic AI creatives produced in days, not weeks, at a fraction of the cost.</span>
              </span>
            </motion.li>

            <motion.li
              variants={shouldReduceMotion ? undefined : rowVariants}
              className="group/row relative flex items-start gap-4 border-b border-brand-blue/20 pb-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-brand-blue/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
              />
              <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                <CheckMark />
                <span>
                  Fully connected pipeline: <PipelineFlow />.
                </span>
              </span>
            </motion.li>

            <motion.li
              variants={shouldReduceMotion ? undefined : rowVariants}
              className="group/row relative flex items-start gap-4 border-b border-brand-blue/20 pb-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-brand-blue/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
              />
              <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                <CheckMark />
                <span>Instant Reply Assistant responds to every lead on WhatsApp within seconds.</span>
              </span>
            </motion.li>

            <motion.li
              variants={shouldReduceMotion ? undefined : rowVariants}
              className="group/row relative flex items-start gap-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-md bg-brand-blue/5 opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
              />
              <span className="relative flex items-start gap-4 w-full transition-transform duration-300 group-hover/row:translate-x-1">
                <CheckMark />
                <span>AI Voice Follow-Up Agent calls leads automatically to qualify them for your team.</span>
              </span>
            </motion.li>
          </motion.ul>
        </div>
      </motion.div>
    </div>
  );
}
