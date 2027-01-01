"use client";

import type { HTMLMotionProps } from "motion/react";
import { motion, useReducedMotion } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & { delay?: number };

export function Reveal({ children, delay = 0, ...props }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  return <motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }} whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }} {...props}>{children}</motion.div>;
}
