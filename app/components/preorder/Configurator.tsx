"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eyebrow, buttonClass, cardClass, cn } from "../ui";

const FINISHES = [
  {
    id: "graphite",
    name: "Graphite",
    swatch: "linear-gradient(135deg,#4a4d52,#1d1e21)",
    tint: "none",
  },
  {
    id: "titanium",
    name: "Titanium",
    swatch: "linear-gradient(135deg,#d9dbde,#8d9096)",
    tint: "grayscale(1) brightness(1.9) contrast(0.85)",
  },
  {
    id: "midnight",
    name: "Midnight",
    swatch: "linear-gradient(135deg,#24395a,#0b1220)",
    tint: "sepia(1) hue-rotate(175deg) saturate(2.2) brightness(0.75)",
  },
] as const;

const SIZES = [6, 7, 8, 9, 10, 11, 12, 13];

type FinishId = (typeof FINISHES)[number]["id"];
type Size = number | "kit";
type Plan = "core" | "pro";

const option =
  "flex min-h-12 items-center gap-3 rounded-xl border px-3.5 text-left text-[14.5px] font-medium transition-[border-color,background-color,box-shadow,transform] duration-150 ease-out active:scale-[0.98]";
const optionIdle =
  "border-white/10 bg-white/[0.03] text-foreground hover:border-white/20 hover:bg-white/[0.05]";
const optionOn =
  "border-accent-blue-light bg-[#0f1724] text-white shadow-[inset_0_0_0_1px_#3b9aff]";

function StepHeader({ title, aside }: { title: string; aside: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {aside}
    </div>
  );
}

export default function Configurator() {
  const reduce = useReducedMotion();
  const [finishId, setFinishId] = useState<FinishId>("graphite");
  const [size, setSize] = useState<Size>(9);
  const [plan, setPlan] = useState<Plan>("pro");
  const [submitted, setSubmitted] = useState(false);

  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const isKit = size === "kit";
  const isPro = plan === "pro";
  const sizeLabel = isKit ? "Size after kit" : `Size ${size}`;

  const row = (key: string, label: string, value: string, accent = false) => (
    <motion.div
      key={key}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={reduce ? undefined : { opacity: 0, height: 0 }}
      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      className="overflow-hidden"
    >
      <div className="flex justify-between gap-4 text-[14.5px]">
        <span className="text-zinc-300">{label}</span>
        <span className={cn("font-mono", accent ? "text-[#8fc4ff]" : "text-white")}>
          {value}
        </span>
      </div>
    </motion.div>
  );

  return (
    <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
      {/* Visual */}
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4 lg:sticky lg:top-[100px]">
        <div className="relative aspect-square w-full overflow-hidden rounded-[28px] border border-white/[0.08]">
          <Image
            src="/product-bg-gradient.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
            priority
            aria-hidden="true"
          />
          <Image
            src="/Core-product.png"
            alt={`Core ring in ${finish.name.toLowerCase()} titanium`}
            width={420}
            height={420}
            priority
            className="absolute left-[8.33%] top-[8.33%] h-[83.33%] w-[83.33%] rounded-[20px] object-cover shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)] transition-[filter] duration-300 ease-out"
            style={{ filter: finish.tint }}
          />
        </div>
        <div className="flex items-center justify-between gap-3 px-1">
          <span className="text-sm text-zinc-300">{finish.name} titanium</span>
          <span className="font-mono text-xs text-text-secondary">{sizeLabel}</span>
        </div>
      </div>

      {/* Configurator */}
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-9">
        <div className="flex flex-col gap-3">
          <Eyebrow>Preorder</Eyebrow>
          <h1 className="text-[44px] font-semibold leading-[1.08] tracking-[-0.04em] text-white">
            Claim your Core
          </h1>
          <p className="text-base leading-relaxed text-muted">
            Rings ship in March 2027, in the order they were placed. You can
            change your finish or size until then.
          </p>
        </div>

        {/* Finish */}
        <div className="flex flex-col gap-3.5">
          <StepHeader
            title="Finish"
            aside={<span className="text-sm text-[#9a9aa0]">{finish.name}</span>}
          />
          <div role="group" aria-label="Finish" className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-2.5">
            {FINISHES.map((f) => {
              const on = f.id === finishId;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFinishId(f.id)}
                  className={cn(option, on ? optionOn : optionIdle)}
                >
                  <span
                    className="size-[22px] flex-none rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]"
                    style={{ background: f.swatch }}
                  />
                  {f.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Size */}
        <div className="flex flex-col gap-3.5">
          <StepHeader
            title="Size"
            aside={
              <Link href="/resources#help" className="text-sm text-link hover:text-link-hover">
                Sizing guide
              </Link>
            }
          />
          <div role="group" aria-label="Ring size (US)" className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {SIZES.map((n) => {
              const on = size === n;
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSize(n)}
                  className={cn(option, "justify-center px-0 tabular-nums", on ? optionOn : optionIdle)}
                >
                  {n}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-pressed={isKit}
            onClick={() => setSize("kit")}
            className={cn(option, "min-h-14 justify-between", isKit ? optionOn : optionIdle)}
          >
            <span className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="size-5 flex-none" fill="none" stroke="#5aa9ff" strokeWidth="1.7" aria-hidden="true">
                <circle cx="8" cy="12" r="4" />
                <circle cx="16" cy="12" r="5" />
              </svg>
              Not sure? Send me a free sizing kit first
            </span>
            <span className="font-mono text-xs text-[#8fc4ff]">FREE</span>
          </button>
        </div>

        {/* Plan */}
        <div className="flex flex-col gap-3.5">
          <StepHeader
            title="Plan"
            aside={
              <Link href="/pricing" className="text-sm text-link hover:text-link-hover">
                Compare plans
              </Link>
            }
          />
          <div role="group" aria-label="Plan" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={!isPro}
              onClick={() => setPlan("core")}
              className={cn(option, "flex-col items-start gap-1.5 px-[18px] py-4", !isPro ? optionOn : optionIdle)}
            >
              <span className="text-[15px] font-semibold text-white">Core</span>
              <span className="text-[13.5px] font-normal text-[#9a9aa0]">
                Ring and core features. No subscription.
              </span>
            </button>
            <button
              type="button"
              aria-pressed={isPro}
              onClick={() => setPlan("pro")}
              className={cn(option, "flex-col items-start gap-1.5 px-[18px] py-4", isPro ? optionOn : optionIdle)}
            >
              <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-white">
                Core + Pro
                <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#8fc4ff]">
                  3 MONTHS FREE
                </span>
              </span>
              <span className="text-[13.5px] font-normal text-[#9a9aa0]">
                AI coach, recovery reports, desktop shield. Then $8/mo.
              </span>
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className={cn(cardClass, "flex flex-col gap-3.5 p-6")}>
          <h2 className="text-base font-semibold text-white">Order summary</h2>
          <div className="flex justify-between gap-4 text-[14.5px]">
            <span className="text-zinc-300">
              Core ring · {finish.name} · {sizeLabel}
            </span>
            <span className="font-mono text-white">$299</span>
          </div>
          <AnimatePresence initial={false}>
            {isPro ? row("pro", "Core Pro · first 3 months", "Included", true) : null}
            {isKit ? row("kit", "Sizing kit", "Free", true) : null}
          </AnimatePresence>
          <div className="flex justify-between gap-4 text-[14.5px]">
            <span className="text-zinc-300">Shipping</span>
            <span className="font-mono text-[#8fc4ff]">Free</span>
          </div>
          <div aria-hidden="true" className="my-1 h-px bg-[#26262a]" />
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[15px] font-semibold text-white">Due today</span>
            <span className="font-mono text-[22px] text-white">$299</span>
          </div>
          <AnimatePresence initial={false}>
            {isPro ? (
              <motion.p
                key="pro-note"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden text-[13px] text-[#9a9aa0]"
              >
                Then $8/mo for Pro, starting 3 months after your ring
                arrives. Cancel anytime.
              </motion.p>
            ) : null}
          </AnimatePresence>

          {submitted ? (
            <p role="status" className="mt-1.5 rounded-[11px] border border-[#1d3550] bg-[#0f1724] px-4 py-3 text-sm text-[#cfe6ff]">
              Your selection is saved. Checkout isn&apos;t connected yet.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className={buttonClass("primary", "mt-1.5 h-12 w-full rounded-[11px]")}
            >
              Continue to checkout
            </button>
          )}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-text-secondary">
            <span>30-day returns</span>
            <span aria-hidden="true">·</span>
            <span>2-year warranty</span>
            <span aria-hidden="true">·</span>
            <span>Secure checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}
