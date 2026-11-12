"use client";

import { motion, useReducedMotion } from "framer-motion";

const STEPS = ["01", "02", "03"];

/**
 * Compact "journey" stepper shown above the Three Pillars cards: three
 * numbered nodes with two beam segments between them that draw in
 * (scaleX, transform-origin: left) as the section scrolls into view —
 * Blueprint → Studio → Growth Engine. Purely decorative (aria-hidden); the
 * real step numbers live on each PillarCard below for screen readers.
 */
export function PillarConnector() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="hidden sm:flex items-center justify-center max-w-2xl mx-auto mb-12 px-4"
    >
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center flex-1 last:flex-initial">
          <motion.span
            initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.5 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1], delay: i * 0.25 }}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center font-mono text-[11px] font-black text-brand-blue"
          >
            {step}
          </motion.span>
          {i < STEPS.length - 1 && (
            <div className="flex-1 h-px mx-3 bg-brand-blue/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-brand-blue via-brand-blue to-brand-orange"
                style={{ transformOrigin: "left" }}
                initial={shouldReduceMotion ? undefined : { scaleX: 0 }}
                whileInView={shouldReduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.25 + 0.2 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
