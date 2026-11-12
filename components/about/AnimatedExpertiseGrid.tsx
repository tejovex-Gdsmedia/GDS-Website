"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ExpertiseCard } from "@/components/about/ExpertiseCard";

interface ExpertiseItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function SpotlightCard({ item }: { item: ExpertiseItem }) {
  const reduced = useReducedMotion() ?? false;
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowBackground = useTransform([mouseX, mouseY], ([x, y]: number[]) =>
    `radial-gradient(260px circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.22), transparent 65%)`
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

  return (
    <motion.div variants={reduced ? undefined : itemVariants}>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group/spot relative rounded-md"
      >
        <ExpertiseCard title={item.title} description={item.description} icon={item.icon} />
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-md opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
            style={{ background: glowBackground }}
          />
        )}
      </div>
    </motion.div>
  );
}

/**
 * Staggered whileInView entrance + a cursor-following spotlight layered
 * on top of each ExpertiseCard (left untouched) -- the spotlight is a
 * faint white radial highlight, subtle enough not to fight the card's
 * own hover-reveal panel.
 */
export function AnimatedExpertiseGrid({ items }: { items: ExpertiseItem[] }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {items.map((item) => (
        <SpotlightCard key={item.title} item={item} />
      ))}
    </motion.div>
  );
}
