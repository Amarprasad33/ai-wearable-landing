"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/*
 * Section and card entrance: the same fade + blur + rise as the feature
 * cards, on a stronger ease-out so the movement is front-loaded.
 *
 *   opacity 0 → 1, blur 4px → 0, translateY(16px) → 0
 *   0.5s on cubic-bezier(0.23, 1, 0.32, 1)
 *
 * Animates the full `transform` string so Motion can hand it to WAAPI
 * (hardware-accelerated) instead of driving `y` on the main thread.
 * Reduced motion keeps a short opacity fade and drops the movement.
 * Stagger siblings by passing delay = index * 0.06.
 */

const ENTER = {
  rise: 16, // px
  blur: 4, // px
  duration: 0.5,
  ease: [0.23, 1, 0.32, 1] as const,
};

export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const MotionTag = as === "li" ? motion.li : motion.div;

  if (reduce) {
    return (
      <MotionTag
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.25, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={{
        opacity: 0,
        transform: `translateY(${ENTER.rise}px)`,
        filter: `blur(${ENTER.blur}px)`,
      }}
      whileInView={{
        opacity: 1,
        transform: "translateY(0px)",
        filter: "blur(0px)",
      }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: ENTER.duration, delay, ease: ENTER.ease }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
