"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { TestimonialPlaceholder } from "@/components/ui/shared";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/** Staggered whileInView entrance for the two testimonial placeholder cards. */
export function AnimatedTestimonialsGrid({ count }: { count: number }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div key={i} variants={reduced ? undefined : itemVariants}>
          <TestimonialPlaceholder />
        </motion.div>
      ))}
    </motion.div>
  );
}
