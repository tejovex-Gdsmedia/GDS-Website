"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useFinePointer } from "@/components/services/useFinePointer";

interface ServiceProcessStep {
  title: string;
  description: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function useCardTilt(allowTilt: boolean) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 150, damping: 18, mass: 0.3 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), springConfig);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!allowTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }
  function handlePointerLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return { cardRef, rotateX, rotateY, handlePointerMove, handlePointerLeave };
}

function StepCard({
  step,
  index,
  isActive,
  allowTilt,
  reduced,
}: {
  step: ServiceProcessStep;
  index: number;
  isActive: boolean;
  allowTilt: boolean;
  reduced: boolean;
}) {
  const { cardRef, rotateX, rotateY, handlePointerMove, handlePointerLeave } = useCardTilt(allowTilt);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={allowTilt ? { perspective: 1000 } : undefined}
      className={`group relative isolate rounded-lg p-[1px] overflow-hidden transition-transform duration-300 ${
        isActive ? "scale-[1.02]" : ""
      }`}
    >
      {!reduced && <div className="gds-engine-glow" aria-hidden="true" />}
      <motion.div
        style={allowTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className={`relative z-10 rounded-[calc(var(--radius-lg)-1px)] border bg-brand-surface/60 backdrop-blur-sm p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
          isActive ? "border-brand-blue/50 shadow-soft-lg" : "border-brand-blue/15 shadow-soft-sm"
        }`}
      >
        <span
          aria-hidden="true"
          className="process-number-float block font-display text-5xl sm:text-6xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-br from-brand-blue to-brand-orange opacity-70"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="font-display text-lg font-bold text-brand-ink mb-1">{step.title}</h3>
        <p className="text-brand-ink/70 text-sm leading-relaxed">{step.description}</p>
      </motion.div>
    </div>
  );
}

function StepDot({ isActive, reduced }: { isActive: boolean; reduced: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 flex-shrink-0 w-3 h-3 rounded-full border-2 border-brand-bg transition-colors ${
        reduced ? "" : "duration-300"
      } ${isActive ? "bg-brand-orange" : "bg-brand-blue/40"}`}
    />
  );
}

function MobileStep({ step, index, isLast, reduced }: { step: ServiceProcessStep; index: number; isLast: boolean; reduced: boolean }) {
  const finePointer = useFinePointer();
  const activeRef = useRef<HTMLDivElement>(null);
  const isActive = useInView(activeRef, { margin: "-42% 0px -42% 0px" });

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 32, rotateX: -10 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: EASE, delay: Math.min(index, 4) * 0.06 } },
  };

  return (
    <motion.div
      ref={activeRef}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.4 }}
      variants={cardVariants}
      style={{ perspective: 1000 }}
      className="flex gap-4"
    >
      <div className="flex flex-col items-center">
        <StepDot isActive={isActive} reduced={reduced} />
        {!isLast && <span className="flex-1 w-px bg-gradient-to-b from-brand-blue/40 to-brand-blue/10 mt-1" />}
      </div>
      <div className="flex-1 pb-10">
        <StepCard step={step} index={index} isActive={isActive} allowTilt={finePointer && !reduced} reduced={reduced} />
      </div>
    </motion.div>
  );
}

function DesktopStep({ step, index, reduced }: { step: ServiceProcessStep; index: number; reduced: boolean }) {
  const finePointer = useFinePointer();
  const activeRef = useRef<HTMLDivElement>(null);
  const isActive = useInView(activeRef, { margin: "-42% 0px -42% 0px" });

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 32, rotateX: -12 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: EASE, delay: Math.min(index, 4) * 0.08 } },
  };

  return (
    <motion.div
      ref={activeRef}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, amount: 0.4 }}
      variants={cardVariants}
      style={{ perspective: 1000 }}
      className="w-[240px] flex-shrink-0"
    >
      <div className="flex justify-center mb-3">
        <StepDot isActive={isActive} reduced={reduced} />
      </div>
      <StepCard step={step} index={index} isActive={isActive} allowTilt={finePointer && !reduced} reduced={reduced} />
    </motion.div>
  );
}

/**
 * "How It Works" process section (shared across all 4 service pages).
 * Mobile: a vertical connected timeline (dot + fill line per row, using
 * flexbox so the line always matches each card's height). Desktop: a
 * horizontal scrollable row of cards with a glowing beam drawn behind
 * the row's dots. Every card: rotateX + translate entrance in sequence,
 * a cursor-following 3D tilt (fine-pointer devices only), a rotating
 * gradient border, a glass/gradient surface, a lift on hover, and a
 * large floating gradient step number. The step nearest the vertical
 * centre of the viewport highlights. Step content comes entirely from
 * props -- nothing here is page-specific.
 */
export function ProcessTimeline({ steps }: { steps: ServiceProcessStep[] }) {
  const reduced = useReducedMotion() ?? false;

  const beamVariants: Variants = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <div>
      {/* Mobile / tablet: vertical connected list */}
      <div className="md:hidden">
        {steps.map((step, i) => (
          <MobileStep key={step.title} step={step} index={i} isLast={i === steps.length - 1} reduced={reduced} />
        ))}
      </div>

      {/* Desktop: horizontal scrollable timeline */}
      <div className="hidden md:block relative overflow-x-auto pb-4 -mx-4 px-4">
        {!reduced && (
          <motion.div
            aria-hidden="true"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={beamVariants}
            style={{ transformOrigin: "left" }}
            className="process-beam absolute left-4 right-4 top-[52px] h-[3px] rounded-full"
          />
        )}
        <div className="relative flex gap-6 w-max">
          {steps.map((step, i) => (
            <DesktopStep key={step.title} step={step} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </div>
  );
}
