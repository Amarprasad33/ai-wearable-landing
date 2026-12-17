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
import { cn } from "../ui";

type Billing = "monthly" | "yearly";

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
            className="absolute inset-0 rounded-[9px] bg-[#232326] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_1px_2px_rgba(0,0,0,0.4)]"
          />
        ) : null}
        <span className="relative inline-flex items-center gap-2">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex w-full flex-col items-center gap-14">
      <div
        role="group"
        aria-label="Billing period"
        className="inline-flex gap-1 rounded-xl border border-[#26262a] bg-card p-1"
      >
        {segment("monthly", "Monthly")}
        {segment(
          "yearly",
          <>
            Yearly
            <span className="font-mono text-[11px] tracking-[0.04em] text-[#8fc4ff]">
              SAVE [X]%
            </span>
          </>,
        )}
      </div>

      <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
        <PlanCard
          name="Core"
          description="The ring, the dock and every core feature. Yours to keep."
          priceMinHeight
          price={<Price size="lg" amount="$[XXX]" suffix="one-time" />}
          priceNote={<span className="text-sm text-text-secondary">No subscription needed</span>}
          cta={{ label: "Claim your Core", href: "/preorder" }}
          features={coreFeatures}
        />
        <PlanCard
          featured
          name="Core + Pro"
          tag={<RecommendedTag />}
          description="Everything in Core, plus an AI coach that plans your deep work and recovery."
          priceMinHeight
          price={
            <Price
              size="lg"
              amount="$[XXX]"
              suffixClass="text-zinc-300"
              suffix={
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={billing}
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="inline-block"
                  >
                    {yearly ? "+ $[XXX]/yr" : "+ $[XX]/mo"}
                  </motion.span>
                </AnimatePresence>
              }
            />
          }
          priceNote={
            <span className="text-sm text-[#9a9aa0]">
              {yearly
                ? "Billed yearly after [3] free months"
                : "Billed monthly after [3] free months"}
            </span>
          }
          cta={{ label: "Claim your Core + Pro", href: "/preorder" }}
          features={proFeatures}
        />
        <PlanCard
          name="Core for Teams"
          description="Shared quiet hours and anonymous insights for your whole team."
          priceMinHeight
          price={<Price size="lg" amount="Custom" />}
          priceNote={<span className="text-sm text-text-secondary">For teams of [10] or more</span>}
          cta={{ label: "Talk to sales", href: "/contact" }}
          features={teamFeatures}
        />
      </div>
    </div>
  );
}
