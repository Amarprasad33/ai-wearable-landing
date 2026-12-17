"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  PlanCard,
  Price,
  RecommendedTag,
  coreFeatures,
  proFeatures,
  teamFeatures,
} from "../PlanCards";
import Reveal from "../Reveal";
import { cn } from "../ui";

type Billing = "monthly" | "yearly";

/*
 * Entrance: toggle first, then the three plans left to right.
 *   0.04s  billing toggle
 *   0.10s  Core
 *   0.16s  Core + Pro (then its border sheen at +0.45s)
 *   0.22s  Teams
 */
const STAGGER = { toggle: 0.04, first: 0.1, step: 0.06 };

export default function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const reduce = useReducedMotion();
  const yearly = billing === "yearly";

  const segment = (value: Billing, label: React.ReactNode) => {
    const active = billing === value;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => setBilling(value)}
        className={cn(
          "relative inline-flex h-9 items-center gap-2 rounded-[9px] px-4 text-sm font-medium transition-colors duration-200",
          active ? "text-white" : "text-muted hover:text-white",
        )}
      >
        {active ? (
          <motion.span
            layoutId="billing-pill"
            transition={
              reduce ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.35 }
            }
            className="absolute inset-0 rounded-[9px] bg-[#26262a] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.4)]"
          />
        ) : null}
        <span className="relative inline-flex items-center gap-2">{label}</span>
      </button>
    );
  };

  const proSuffix = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={billing}
        initial={reduce ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -4 }}
        transition={{ duration: 0.15 }}
        className="inline-block"
      >
        {yearly ? "+ $80/yr" : "+ $8/mo"}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <div className="flex w-full flex-col items-center gap-14">
      <Reveal
        delay={STAGGER.toggle}
        className="inline-flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-1"
      >
        <div role="group" aria-label="Billing period" className="flex gap-1">
          {segment("monthly", "Monthly")}
          {segment(
            "yearly",
            <>
              Yearly
              <span className="font-mono text-[11px] tracking-[0.04em] text-[#8fc4ff]">
                SAVE 17%
              </span>
            </>,
          )}
        </div>
      </Reveal>

      <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        <Reveal delay={STAGGER.first} className="h-full">
          <PlanCard
            name="Core"
            description="The ring, the dock and every core feature. Yours to keep."
            priceMinHeight
            price={<Price size="lg" amount="$299" suffix="one-time" />}
            priceNote={
              <span className="text-sm text-text-secondary">No subscription needed</span>
            }
            cta={{ label: "Claim your Core", href: "/preorder" }}
            features={coreFeatures}
          />
        </Reveal>

        <Reveal delay={STAGGER.first + STAGGER.step} className="h-full">
          <PlanCard
            featured
            name="Core + Pro"
            tag={<RecommendedTag />}
            description="Everything in Core, plus an AI coach that plans your deep work and recovery."
            priceMinHeight
            price={
              <Price size="lg" amount="$299" suffixClass="text-zinc-300" suffix={proSuffix} />
            }
            priceNote={
              <span className="text-sm text-[#9a9aa0]">
                {yearly
                  ? "Billed yearly after 3 free months"
                  : "Billed monthly after 3 free months"}
              </span>
            }
            cta={{ label: "Claim your Core + Pro", href: "/preorder" }}
            features={proFeatures}
          />
        </Reveal>

        <Reveal delay={STAGGER.first + STAGGER.step * 2} className="h-full">
          <PlanCard
            name="Core for Teams"
            description="Shared quiet hours and anonymous insights for your whole team."
            priceMinHeight
            price={<Price size="lg" amount="Custom" />}
            priceNote={
              <span className="text-sm text-text-secondary">For teams of 10 or more</span>
            }
            cta={{ label: "Talk to sales", href: "/contact" }}
            features={teamFeatures}
          />
        </Reveal>
      </div>
    </div>
  );
}
