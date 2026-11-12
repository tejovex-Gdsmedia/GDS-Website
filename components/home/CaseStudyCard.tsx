"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface CaseStudyCardProps {
  industry: string;
  icon: React.ReactNode;
  /** Position in the grid — staggers this card's scroll-reveal. */
  index?: number;
}

/**
 * Portfolio/case-study placeholder card: soft shadow, a slowly-rotating
 * conic-gradient "glow" border (see .case-card-glow in globals.css — pure
 * transform + opacity, no layout-affecting properties), a hover lift, and a
 * staggered whileInView reveal.
 */
export function CaseStudyCard({ industry, icon, index = 0 }: CaseStudyCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const card = (
    <div className="group relative isolate h-full rounded-md p-[1px] overflow-hidden">
      <div className="case-card-glow" aria-hidden="true" />
      <div className="relative z-10 h-full rounded-[calc(var(--radius-md)-1px)] bg-brand-surface shadow-soft-sm p-8 flex flex-col justify-between transition-all duration-300 motion-reduce:transition-none group-hover:shadow-soft-lg group-hover:-translate-y-1">
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[10px] font-black text-brand-blue uppercase tracking-widest bg-brand-blue/10 px-2 py-1 rounded-full border border-brand-blue/20">
              // PORTFOLIO SLOT
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              {icon}
            </span>
          </div>

          <h3 className="font-display text-xl font-black text-brand-ink uppercase mb-2">
            {industry}
          </h3>
          {/* TODO: replace with real approved case study content */}
          <p className="font-mono text-brand-ink/40 text-xs mb-6 leading-relaxed">
            Case study coming soon — real results and metrics to be added here.
          </p>
        </div>

        <div className="pt-4 border-t border-brand-ink/10 flex items-center justify-end">
          <Link
            href="/work"
            className="group/link font-mono text-[10px] font-bold text-brand-blue uppercase tracking-wide inline-flex items-center gap-1 hover:underline whitespace-nowrap"
          >
            View Case Study
            <span className="inline-block transition-transform duration-300 motion-reduce:transition-none group-hover/link:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );

  if (shouldReduceMotion) {
    return <div className="h-full">{card}</div>;
  }

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
    >
      {card}
    </motion.div>
  );
}
