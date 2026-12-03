"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { CALENDLY_URL, WHATSAPP_URL } from "@/lib/routes";

interface ClosingCtaProps {
  heading: string;
  subheading: string;
  /** Defaults to "Book Your Strategy Call" (homepage/about copy). Service pages pass their own approved label. */
  primaryButtonLabel?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Words (punctuation-insensitive) that get a one-time gradient sweep on entry. */
const SWEEP_WORDS: Record<string, string> = {
  grow: "rgba(0, 118, 163, 0.9)", // brand-blue
  ai: "rgba(255, 152, 16, 0.95)", // brand-orange
};

const normalize = (word: string) => word.replace(/[^a-zA-Z]/g, "").toLowerCase();

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const paragraphVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.1 } },
};

const buttonGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

function SweepHeading({ text, reduced }: { text: string; reduced: boolean }) {
  const words = text.split(" ");

  return (
    <h2 className="font-display text-3xl sm:text-5xl font-black text-brand-ink uppercase tracking-tight mb-6">
      {words.map((word, i) => {
        const sweepColor = SWEEP_WORDS[normalize(word)];
        const isLast = i === words.length - 1;

        if (!sweepColor) {
          return (
            <motion.span
              key={`${i}-${word}`}
              variants={reduced ? undefined : wordVariants}
              className="inline-block"
            >
              {word}
              {!isLast && " "}
            </motion.span>
          );
        }

        return (
          <motion.span
            key={`${i}-${word}`}
            variants={reduced ? undefined : wordVariants}
            className="inline-block"
          >
            <motion.span
              className="inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, currentColor 35%, ${sweepColor} 50%, currentColor 65%)`,
                backgroundSize: "260% 100%",
                color: "inherit",
              }}
              initial={reduced ? undefined : { backgroundPositionX: "100%" }}
              whileInView={reduced ? undefined : { backgroundPositionX: "-160%" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.9, ease: "easeInOut", delay: 0.3 + i * 0.05 }}
            >
              {word}
            </motion.span>
            {!isLast && " "}
          </motion.span>
        );
      })}
    </h2>
  );
}

/**
 * Animated closing CTA card (components/ui/shared.tsx's CtaSection renders
 * this). Card fades/rises on scroll with a rotating gradient border
 * (.gds-engine-glow), a floating ambient glow behind it, a cursor-tracked
 * spotlight, and soft floating particle blobs inside. Badge shimmers
 * continuously; the heading reveals word by word with a one-time gradient
 * sweep through "grow"/"AI"; the paragraph fades up after a short delay;
 * the buttons stagger in, with the primary button getting a slow shine
 * sweep + pulsing glow and the WhatsApp button a hover ripple. Both buttons
 * scale slightly on tap. All text, links, fonts and colours are unchanged.
 */
export function ClosingCta({ heading, subheading, primaryButtonLabel = "Book Your Strategy Call" }: ClosingCtaProps) {
  const reduced = useReducedMotion() ?? false;
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glowX = useTransform(mouseX, (v) => `${v * 100}%`);
  const glowY = useTransform(mouseY, (v) => `${v * 100}%`);
  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(0,118,163,0.12), transparent 60%)`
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
    <div className="relative max-w-4xl mx-auto">
      {!reduced && <div className="cta-ambient-glow" aria-hidden="true" />}

      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={reduced ? undefined : "hidden"}
        whileInView={reduced ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3 }}
        variants={cardVariants}
        className="group relative isolate z-10 rounded-lg p-[1px] overflow-hidden"
      >
        {!reduced && <div className="gds-engine-glow" aria-hidden="true" />}

        <div className="relative text-center rounded-[calc(var(--radius-lg)-1px)] border border-brand-blue/15 bg-brand-surface/30 shadow-soft p-12 sm:p-16 overflow-hidden">
          {!reduced && (
            <>
              <span
                aria-hidden="true"
                className="cta-particle w-24 h-24 bg-brand-blue/10 top-4 left-6"
                style={{ animationDelay: "0s" }}
              />
              <span
                aria-hidden="true"
                className="cta-particle w-16 h-16 bg-brand-orange/10 bottom-8 right-10"
                style={{ animationDelay: "2.5s" }}
              />
              <span
                aria-hidden="true"
                className="cta-particle w-20 h-20 bg-brand-blue/10 bottom-0 left-1/3"
                style={{ animationDelay: "4.5s" }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: glowBackground }}
              />
            </>
          )}

          <div className="relative">
            <motion.span
              initial={reduced ? undefined : { opacity: 0, y: -8 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="cta-badge-shimmer inline-block text-[10px] font-mono font-black uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 mb-6 rounded-full border border-brand-blue/20"
            >
              // CONVERSION ENGINE
            </motion.span>

            <motion.div
              initial={reduced ? undefined : "hidden"}
              whileInView={reduced ? undefined : "visible"}
              viewport={{ once: true, amount: 0.4 }}
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
            >
              <SweepHeading text={heading} reduced={reduced} />
            </motion.div>

            <motion.p
              initial={reduced ? undefined : "hidden"}
              whileInView={reduced ? undefined : "visible"}
              viewport={{ once: true, amount: 0.5 }}
              variants={paragraphVariants}
              className="font-mono text-brand-ink/70 text-base sm:text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              {subheading}
            </motion.p>

            <motion.div
              initial={reduced ? undefined : "hidden"}
              whileInView={reduced ? undefined : "visible"}
              viewport={{ once: true, amount: 0.5 }}
              variants={buttonGroupVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                variants={reduced ? undefined : buttonVariants}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-shine cta-btn-glow group/btn rounded-full px-8 py-4 bg-brand-orange text-brand-ink font-mono font-black uppercase tracking-wider text-sm hover:bg-brand-orange-vivid transition-all duration-300 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
              >
                {primaryButtonLabel}
                <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">
                  →
                </span>
              </motion.a>
              <motion.a
                variants={reduced ? undefined : buttonVariants}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn-ripple rounded-full px-8 py-4 border border-brand-green/40 text-brand-green font-mono font-bold uppercase tracking-wider text-sm hover:bg-brand-green/10 transition-all duration-300"
              >
                Chat on WhatsApp
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ClosingCta;
