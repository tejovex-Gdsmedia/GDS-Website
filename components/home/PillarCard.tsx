"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface PillarCardProps {
  index: number;
  number: string;
  icon: React.ReactNode;
  pillarLabel: string;
  shortTag: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
}

/**
 * One card in the homepage "Three Pillars" journey. Pointer-tracked 3D tilt
 * and a cursor-following spotlight glow (framer-motion motion values driving
 * transform: rotateX/rotateY and a radial-gradient positioned via CSS
 * custom properties — the gradient itself is the explicitly-allowed
 * "gradient/glow via CSS" exception; everything else here is transform or
 * opacity), a lift on hover, and a staggered whileInView entrance. All text
 * and the link's href are passed through unchanged from the caller.
 */
export function PillarCard({
  index,
  number,
  icon,
  pillarLabel,
  shortTag,
  title,
  description,
  linkLabel,
  href,
}: PillarCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 150, damping: 18, mass: 0.3 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), springConfig);
  const glowX = useTransform(mouseX, (v) => `${v * 100}%`);
  const glowY = useTransform(mouseY, (v) => `${v * 100}%`);
  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(360px circle at ${x} ${y}, rgba(0,118,163,0.16), transparent 60%)`
  );

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: index * 0.15,
        staggerChildren: 0.12,
        delayChildren: index * 0.15 + 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const card = (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={shouldReduceMotion ? undefined : { perspective: 1000 }}
      className="group relative h-full"
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-full rounded-lg border border-brand-blue/20 bg-brand-surface/30 shadow-soft-sm p-10 flex flex-col justify-between overflow-hidden transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transition-none group-hover:border-brand-blue/60 group-hover:shadow-soft-lg group-hover:-translate-y-1.5"
      >
        {/* Cursor-following spotlight glow — pure CSS gradient, position driven by motion values */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glowBackground }}
          />
        )}

        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <motion.span
                variants={shouldReduceMotion ? undefined : itemVariants}
                className="flex-shrink-0 w-11 h-11 rounded-full bg-brand-blue/10 border border-brand-blue/25 flex items-center justify-center font-display font-black text-brand-blue text-sm"
              >
                {number}
              </motion.span>
              <motion.span
                variants={shouldReduceMotion ? undefined : itemVariants}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-black text-brand-blue uppercase tracking-widest bg-brand-blue/10 px-3 py-1 rounded-full border border-brand-blue/20 transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white"
              >
                <span className="w-3.5 h-3.5">{icon}</span>
                {pillarLabel}
              </motion.span>
            </div>
            <span className="font-mono text-xs text-brand-ink/30">{shortTag}</span>
          </div>

          <motion.h3
            variants={shouldReduceMotion ? undefined : itemVariants}
            className="font-display text-3xl font-black text-brand-ink uppercase mb-4 tracking-tight"
          >
            {title}
          </motion.h3>
          <motion.p
            variants={shouldReduceMotion ? undefined : itemVariants}
            className="font-mono text-brand-ink/70 text-sm leading-relaxed mb-8"
          >
            {description}
          </motion.p>
        </div>

        <div className="relative">
          <Link
            href={href}
            className="pillar-link-shine font-mono text-xs font-black uppercase tracking-wider text-brand-blue hover:underline inline-flex items-center gap-2 bg-brand-blue/10 px-4 py-2 rounded-full border border-brand-blue/20 transition-all duration-300"
          >
            {linkLabel}
            <span className="inline-block transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </motion.div>
    </div>
  );

  if (shouldReduceMotion) {
    return card;
  }

  return (
    <motion.div
      className="h-full"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
    >
      {card}
    </motion.div>
  );
}
