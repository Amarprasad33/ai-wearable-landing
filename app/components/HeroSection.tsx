"use client";

import { Dithering } from "@paper-design/shaders-react";
// import { MeshGradient } from "@paper-design/shaders-react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Shield } from "lucide-react";
import { ButtonLink } from "./ui";

const enter = {
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function formatClock(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

/** Live-ticking focus timer for the hero chip (static under reduced motion). */
function FocusClock() {
  const reduce = useReducedMotion();
  const [seconds, setSeconds] = useState(47 * 60 + 12);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [reduce]);

  return <>{formatClock(seconds)}</>;
}

function LiveDot() {
  return (
    <span className="relative size-2 flex-none">
      <span className="absolute inset-0 animate-ping rounded-full bg-accent-blue-light opacity-70 motion-reduce:animate-none" />
      <span className="absolute inset-0 rounded-full bg-accent-blue-light" />
    </span>
  );
}

export default function HeroSection() {
  const reduce = useReducedMotion();
  const float = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -6, 0] },
          transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <section className="relative flex w-full justify-center overflow-hidden pb-28 pt-40 lg:pb-[120px] lg:pt-[172px]">
      {/* <MeshGradient
        className="absolute inset-0 z-0 pointer-events-none w-full h-full"
        colors={["#9bb2e4", "#0d0d0d", "#2a4f7e", "#08050a"]}
        distortion={0.85}
        swirl={0.42}
        grainMixer={0}
        grainOverlay={0}
        speed={0.84}
        scale={0.84}
        rotation={88}
      /> */}

      <Dithering
        className="absolute inset-0 z-0 pointer-events-none w-full h-full"
        colorBack="#00000000"
        colorFront="#26588c"
        shape="swirl"
        type="8x8"
        size={1.6}
        speed={1}
        scale={4}
        offsetX={0.4}
      />

      <div className="relative z-[5] mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-14 px-6">
        {/* Left Content */}
        <div className="flex max-w-[600px] flex-[1_1_520px] flex-col items-start gap-7">
          {/* Badge */}
          <motion.div
            {...enter}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="inline-flex h-8 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] pl-3 pr-3.5 backdrop-blur-sm"
          >
            <LiveDot />
            <span className="text-[13px] font-medium text-zinc-300">
              Join 5000+ hyper-focused individuals
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...enter}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="text-[44px] font-semibold leading-[1.02] tracking-[-0.042em] text-white sm:text-[56px] lg:text-[64px]"
          >
            Silence the noise
            <br />
            with <span className="text-accent-blue-light">Core</span>.
            <br />
            <span className="text-[#7d7d84]">Master your flow.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            {...enter}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="max-w-[480px] text-lg leading-relaxed text-muted"
          >
            The world&apos;s first AI wearable built to protect your attention.
            Core shields your flow state so you can do in hours what takes
            others days.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...enter}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/preorder">Claim your Core</ButtonLink>
            <ButtonLink href="#how" variant="ghost">
              See how it works
            </ButtonLink>
          </motion.div>

          <motion.div
            {...enter}
            transition={{ duration: 0.3, delay: 0.7 }}
            className="flex flex-wrap items-center gap-x-[18px] gap-y-2 font-mono text-xs tracking-[0.02em] text-text-secondary"
          >
            <span>Ships [Month 2027]</span>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-[#48484e]" />
            <span>Free sizing kit</span>
            <span aria-hidden="true" className="size-[3px] rounded-full bg-[#48484e]" />
            <span>[30]-day returns</span>
          </motion.div>
        </div>

        {/* Right Content - Product Image Card */}
        <div className="flex min-w-0 max-w-[480px] flex-[1_1_400px] justify-center">
          <div className="relative aspect-square w-full">
            <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-white/[0.08]">
              <Image
                src="/product-bg-gradient.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover"
                priority
                aria-hidden="true"
              />
            </div>
            <Image
              src="/Core-product.png"
              alt="Core ring in graphite titanium with a thin blue light line"
              width={420}
              height={420}
              priority
              className="absolute left-[8.33%] top-[8.33%] h-[83.33%] w-[83.33%] rounded-[20px] object-cover shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)]"
            />

            {/* Floating status chips */}
            <motion.div
              {...float(0)}
              className="absolute left-2 top-[12%] flex items-center gap-3 rounded-[14px] border border-white/[0.09] bg-[rgba(15,15,17,0.86)] py-3 pl-3.5 pr-4 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-[10px] sm:-left-7"
            >
              <LiveDot />
              <span className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9a9aa0]">
                  Deep focus
                </span>
                <span className="font-mono text-lg tabular-nums text-white">
                  <FocusClock />
                </span>
              </span>
            </motion.div>

            <motion.div
              {...float(3)}
              className="absolute bottom-[10%] right-2 flex items-center gap-3 rounded-[14px] border border-white/[0.09] bg-[rgba(15,15,17,0.86)] py-3 pl-3 pr-4 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-[10px] sm:-right-6"
            >
              <span className="flex size-[34px] flex-none items-center justify-center rounded-[10px] border border-[#1368c0] bg-[#0c2845]">
                <Shield className="size-[18px] text-link" strokeWidth={1.8} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium text-white">Shield on</span>
                <span className="text-[12.5px] text-[#9a9aa0]">
                  14 notifications held
                </span>
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
