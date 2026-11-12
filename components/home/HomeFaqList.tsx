"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";

interface FaqItem {
  question: string;
  answer: string;
}

interface HomeFaqListProps {
  items: FaqItem[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/**
 * Homepage FAQ list -- same visual design as the original static markup
 * (Q.0X badge, uppercase question, indented answer), now an accordion:
 * click toggles the answer open/closed (animated height + fade/slide),
 * the trailing chevron rotates, the open item gets a highlighted border,
 * and the rows reveal with a staggered whileInView entrance.
 */
export function HomeFaqList({ items }: HomeFaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      variants={shouldReduceMotion ? undefined : listVariants}
      className="space-y-6"
    >
      {items.map((faq, i) => {
        const isOpen = openIndex === i;
        const panelId = `home-faq-panel-${i}`;
        const buttonId = `home-faq-trigger-${i}`;

        return (
          <motion.div
            key={faq.question}
            variants={shouldReduceMotion ? undefined : itemVariants}
            className={`rounded-md border bg-brand-surface/40 shadow-soft-sm transition-all duration-300 hover:shadow-soft ${
              isOpen ? "border-brand-blue/50 bg-brand-surface/70" : "border-brand-blue/15 hover:border-brand-blue/40"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full text-left p-8 flex items-center gap-3"
              >
                <span className="font-mono text-xs font-black text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded-full border border-brand-blue/20 flex-shrink-0">
                  Q.0{i + 1}
                </span>
                <span className="font-display text-lg sm:text-xl font-black text-brand-ink uppercase tracking-tight flex-1">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full border border-brand-blue/25 text-brand-blue transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="content"
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={shouldReduceMotion ? {} : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  style={{ overflow: "hidden" }}
                >
                  <motion.p
                    initial={shouldReduceMotion ? undefined : { y: -8, opacity: 0 }}
                    animate={shouldReduceMotion ? undefined : { y: 0, opacity: 1 }}
                    transition={{ duration: 0.35, ease: EASE, delay: 0.05 }}
                    className="font-mono text-brand-ink/70 text-sm leading-relaxed pl-10 pb-8 pr-8"
                  >
                    {faq.answer}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
