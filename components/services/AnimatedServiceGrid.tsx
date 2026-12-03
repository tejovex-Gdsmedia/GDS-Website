"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useFinePointer } from "@/components/services/useFinePointer";

interface ServiceListItem {
  title: string;
  description: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function ServiceCard({ title, description, index }: ServiceListItem & { index: number }) {
  const reduced = useReducedMotion() ?? false;
  const finePointer = useFinePointer();
  const allowTilt = finePointer && !reduced;

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 150, damping: 18, mass: 0.3 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig);
  const glowBackground = useTransform([mouseX, mouseY], ([x, y]: number[]) =>
    `radial-gradient(260px circle at ${x * 100}% ${y * 100}%, rgba(0,118,163,0.14), transparent 60%)`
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
    <motion.div variants={reduced ? undefined : itemVariants} className="h-full">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={allowTilt ? { perspective: 1000 } : undefined}
        className="group relative isolate h-full rounded-md p-[1px] overflow-hidden"
      >
        {!reduced && <div className="gds-engine-glow" aria-hidden="true" />}
        <motion.div
          style={allowTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
          className="pillar-link-shine relative z-10 h-full rounded-[calc(var(--radius-md)-1px)] bg-brand-surface shadow-soft-sm p-8 flex flex-col transition-shadow duration-300 group-hover:shadow-soft overflow-hidden"
        >
          {!reduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: glowBackground }}
            />
          )}
          <div className="relative flex items-center justify-between mb-4">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-blue/10 border border-brand-blue/25 flex items-center justify-center font-display font-black text-brand-blue text-xs">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="w-5 h-5 text-brand-blue/40 transition-all duration-300 group-hover:text-brand-blue group-hover:scale-110 group-hover:rotate-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
              </svg>
            </span>
          </div>
          <h3 className="relative font-display text-lg font-bold text-brand-ink mb-2">{title}</h3>
          <p className="relative text-brand-ink/70 text-sm leading-relaxed flex-1">{description}</p>
          <span
            aria-hidden="true"
            className="relative mt-3 self-end text-brand-blue text-base opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
          >
            →
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * "What's Included" card grid (shared across all 4 service pages). Cards
 * stagger in on scroll; each gets a rotating gradient border
 * (.gds-engine-glow), a cursor-following spotlight, a 3D tilt that
 * follows the cursor (fine-pointer devices only), a shine sweep on hover
 * (.pillar-link-shine), a number badge, a small icon that scales/rotates
 * on hover, and an arrow that slides in on hover. No text is added or
 * changed -- items come entirely from props.
 */
export function AnimatedServiceGrid({ items }: { items: ServiceListItem[] }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
      className="grid sm:grid-cols-2 gap-6"
    >
      {items.map((item, i) => (
        <ServiceCard key={item.title} title={item.title} description={item.description} index={i} />
      ))}
    </motion.div>
  );
}
