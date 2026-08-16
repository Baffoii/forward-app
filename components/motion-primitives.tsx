"use client";

import { Children, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const enter: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: index * 0.045, type: "spring", stiffness: 260, damping: 25 },
  }),
};

export function AnimatedGroup({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <motion.div custom={index} variants={reduce ? undefined : enter} initial="hidden" animate="visible">
          {child}
        </motion.div>
      ))}
    </div>
  );
}

export function TextEffect({ children, className }: { children: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(7px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
    >
      {children}
    </motion.span>
  );
}

export function TiltCard({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      className={className}
      onClick={onClick}
      whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
    >
      {children}
    </motion.button>
  );
}

export function PageTransition({ pageKey, children }: { pageKey: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pageKey}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function GlowCard({ children, className, accent = "var(--violet)" }: { children: ReactNode; className?: string; accent?: string }) {
  return (
    <motion.div
      className={cn("card", className)}
      style={{ "--accent": accent } as React.CSSProperties}
      whileHover={{ borderColor: accent, boxShadow: `0 16px 48px color-mix(in srgb, ${accent} 16%, transparent)` }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
