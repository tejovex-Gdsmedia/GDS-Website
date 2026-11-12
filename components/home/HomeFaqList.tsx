"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ExpandableCard } from "@/components/ui/expandable-card";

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
 * Homepage FAQ list, built on the shared ExpandableCard (components/ui):
 * each question is its own card that morphs open on click (spring height,
 * rotating chevron, fade-in answer), with the list itself revealing in a
 * staggered whileInView entrance. First card starts open.
 */
export function HomeFaqList({ items }: HomeFaqListProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? undefined : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      variants={shouldReduceMotion ? undefined : listVariants}
      className="space-y-6"
    >
      {items.map((faq, i) => (
        <motion.div key={faq.question} variants={shouldReduceMotion ? undefined : itemVariants}>
          <ExpandableCard title={`Q.0${i + 1} — ${faq.question}`} defaultExpanded={i === 0}>
            <p className="font-mono text-brand-ink/70 text-sm leading-relaxed">{faq.answer}</p>
          </ExpandableCard>
        </motion.div>
      ))}
    </motion.div>
  );
}
