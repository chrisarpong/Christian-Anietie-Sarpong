"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroOrbitalAccent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-square w-full max-w-[18rem] items-center justify-center sm:max-w-[20rem]"
    >
      <div className="absolute inset-0 rounded-full border border-border bg-surface/40" />

      <motion.svg
        viewBox="0 0 240 240"
        className="size-full text-border-strong"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 48, repeat: Infinity, ease: "linear" }
        }
      >
        <circle
          cx="120"
          cy="120"
          r="94"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="120"
          cy="120"
          r="64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="120" cy="26" r="4" className="fill-accent" />
        <circle cx="184" cy="120" r="3" className="fill-foreground/60" />
      </motion.svg>

      <motion.div
        className="absolute flex size-20 items-center justify-center rounded-full border border-accent/40 bg-surface-elevated"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.04, 1], opacity: [0.9, 1, 0.9] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <span className="font-mono text-xs font-semibold tracking-widest text-accent-text">
          GH // ACC
        </span>
      </motion.div>
    </div>
  );
}
