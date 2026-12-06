"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export default function PageTemplate({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }
      }
    >
      {children}
    </motion.div>
  );
}
