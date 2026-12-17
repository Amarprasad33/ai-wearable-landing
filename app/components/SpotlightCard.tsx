"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "./ui";

/*
 * A raised card with a cursor-tracked border glow.
 *
 *   hover        glow fades in (250ms ease) and follows the pointer
 *   accent       blue surface + a single light sweep along the border
 *                the first time the card scrolls into view
 *
 * The pointer position is written straight to the glow element's style
 * (no React state, no re-render, no inherited-variable recalcs). Hover is
 * gated by Tailwind v4's `group-hover`, so touch devices never see it.
 */

const SHEEN = {
  delay: 0.45, // after the card's own entrance settles
  duration: 1.3,
  ease: [0.645, 0.045, 0.355, 1] as const, // on-screen travel: ease-in-out
};

export default function SpotlightCard({
  children,
  className,
  href,
  tone = "blue",
  accent = false,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  tone?: "blue" | "neutral";
  accent?: boolean;
}) {
  const glow = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const el = glow.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  const classes = cn(
    "surface group/spot relative isolate",
    accent && "surface-accent",
    className,
  );

  const layers = (
    <>
      <span
        ref={glow}
        aria-hidden="true"
        className={cn(
          "spotlight group-hover/spot:opacity-100",
          tone === "neutral" && "spotlight-neutral",
        )}
      />
      {accent && !reduce ? (
        <motion.span
          aria-hidden="true"
          className="sheen"
          initial={{ backgroundPosition: "130% 0" }}
          whileInView={{ backgroundPosition: "-30% 0" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={SHEEN}
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} onPointerMove={onPointerMove} className={classes}>
        {layers}
        {children}
      </Link>
    );
  }

  return (
    <div onPointerMove={onPointerMove} className={classes}>
      {layers}
      {children}
    </div>
  );
}
