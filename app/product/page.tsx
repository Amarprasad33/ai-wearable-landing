import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "../components/Reveal";
import AppScreens from "../components/product/AppScreens";
import {
  ButtonLink,
  Container,
  Eyebrow,
  SectionHeader,
  bodyClass,
  cardClass,
  cn,
  headingClass,
  ledeClass,
} from "../components/ui";

export const metadata: Metadata = {
  title: "The ring",
  description:
    "A titanium ring with a full sensor array, a haptic engine and an on-device AI model that learns how you think.",
};

const finishes = [
  { name: "Graphite", swatch: "linear-gradient(135deg,#4a4d52,#1d1e21)", selected: true },
  { name: "Titanium", swatch: "linear-gradient(135deg,#d9dbde,#8d9096)" },
  { name: "Midnight", swatch: "linear-gradient(135deg,#24395a,#0b1220)" },
];

const layers = [
  {
    title: "Titanium shell",
    body: "Scratch-resistant, brushed finish",
    plate: "border-[#4a4d53] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_10px_24px_-10px_rgba(0,0,0,0.8)]",
  },
  {
    title: "Curved battery",
    body: "Up to [N] days per charge",
    plate: "border-[#33383f] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.8)]",
  },
  {
    title: "Haptic engine",
    body: "Linear actuator for precise taps",
    plate: "border-[#26303c] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.8)]",
  },
  {
    title: "On-device AI",
    body: "Your focus model never leaves the ring",
    plate: "border-[#123a66] shadow-[0_0_24px_-4px_rgba(1,113,229,0.55)]",
  },
  {
    title: "Sensor array",
    body: "Heart rate, EDA, temperature, motion",
    plate: "border-dotted border-accent-blue-light opacity-90",
  },
];

const signals: { title: string; body: string; art: ReactNode }[] = [
  {
    title: "Heart-rate variability",
    body: "The clearest window into stress and cognitive strain.",
    art: (
      <path
        d="M0 40 L20 38 L30 22 L38 50 L46 36 L70 38 L90 36 L100 18 L108 52 L116 34 L140 37 L160 35 L170 20 L178 48 L186 34 L220 36"
        fill="none"
        stroke="#3b9aff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Electrodermal activity",
    body: "Tiny changes in skin conductance that track arousal and alertness.",
    art: (
      <path
        d="M0 46 C30 46 40 30 60 32 S90 50 110 40 S140 14 160 18 S200 38 220 30"
        fill="none"
        stroke="#3b9aff"
        strokeWidth="1.6"
      />
    ),
  },
  {
    title: "Skin temperature",
    body: "Maps your circadian rhythm to predict daily peaks and dips.",
    art: (
      <>
        <path d="M0 44 C50 44 70 16 110 16 S170 44 220 44" fill="none" stroke="#3b9aff" strokeWidth="1.6" />
        <path d="M0 44 C50 44 70 16 110 16 S170 44 220 44 V64 H0 Z" fill="#3b9aff" opacity="0.08" />
      </>
    ),
  },
  {
    title: "Motion",
    body: "Picks up restlessness, bursts of activity and when you've been still too long.",
    art: (
      <g fill="#3b9aff">
        {[14, 22, 10, 6, 6, 6, 30, 38, 18, 6, 6, 12, 24, 6, 6, 16, 6, 6].map((h, i) => (
          <rect key={i} x={4 + i * 12} y={52 - h} width="6" height={h} rx="2" />
        ))}
      </g>
    ),
  },
];

const specs: [string, string][] = [
  ["Materials", "Titanium shell, hypoallergenic inner coating"],
  ["Finishes", "Graphite, Titanium, Midnight"],
  ["Sizes", "US [6–13]"],
  ["Width and thickness", "[N] mm wide, [N] mm thick"],
  ["Weight", "[N]–[N] g depending on size"],
  ["Sensors", "Optical heart rate, electrodermal activity, skin temperature, 3-axis accelerometer"],
  ["Haptics", "Linear resonant actuator"],
  ["Battery", "Up to [N] days"],
  ["Charging", "Magnetic dock, full in about [N] minutes"],
  ["Water resistance", "[Rating]"],
  ["Connectivity", "Bluetooth Low Energy [version]"],
  ["Works with", "[iOS 17+ and Android 13+]; desktop shield on [macOS and Windows]"],
];

const inTheBox: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Core ring",
    body: "In your size and finish",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="5.5" />
      </>
    ),
  },
  {
    title: "Charging dock",
    body: "Magnetic, drops into place",
    icon: (
      <>
        <path d="M4 16h16" />
        <path d="M6 16c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <path d="M12 6v2" />
      </>
    ),
  },
  {
    title: "USB-C cable",
    body: "1 m, braided",
    icon: (
      <>
        <rect x="9" y="3" width="6" height="7" rx="1.5" />
        <path d="M12 10v5c0 3-2 5-5 5" />
      </>
    ),
  },
  {
    title: "Quick-start card",
    body: "Set up in under a minute",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </>
    ),
  },
];

export default function ProductPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-28 pt-40 md:pt-[172px]">
        <div className="dither dither-bottom" aria-hidden="true" />
        <Container className="relative flex flex-col items-center gap-7 text-center">
          <Reveal className="flex flex-col items-center gap-7">
            <Eyebrow>Core ring</Eyebrow>
            <h1 className="max-w-[920px] text-balance text-[44px] font-semibold leading-[1.04] tracking-[-0.042em] text-white md:text-[64px]">
              Small enough to forget. Smart enough to guard your focus.
            </h1>
            <p className={cn(ledeClass, "max-w-[560px] text-lg")}>
              A titanium ring with a full sensor array, a haptic engine and an
              on-device AI model that learns how you think.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/preorder">Claim your Core</ButtonLink>
              <ButtonLink href="#specs" variant="ghost">
                View tech specs
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative mt-8 aspect-square w-full max-w-[560px]">
            <div className="absolute inset-0 overflow-hidden rounded-[32px] border border-white/[0.08]">
              <Image
                src="/product-bg-gradient.png"
                alt=""
                fill
                sizes="560px"
                className="object-cover"
                aria-hidden="true"
              />
            </div>
            <Image
              src="/Core-product.png"
              alt="Core ring in graphite titanium"
              width={420}
              height={420}
              className="absolute left-[8.33%] top-[8.33%] h-[83.33%] w-[83.33%] rounded-3xl object-cover shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75)]"
            />
          </Reveal>

          <div className="flex flex-col items-center gap-3.5">
            <ul className="flex gap-3.5" aria-label="Finishes">
              {finishes.map((f) => (
                <li
                  key={f.name}
                  title={f.name}
                  className="size-[30px] rounded-full"
                  style={{
                    background: f.swatch,
                    boxShadow: f.selected
                      ? "0 0 0 2px #141414, 0 0 0 3.5px #3b9aff"
                      : "0 0 0 2px #141414, 0 0 0 3px #2a2a2e",
                  }}
                >
                  <span className="sr-only">{f.name}</span>
                </li>
              ))}
            </ul>
            <span className="font-mono text-xs tracking-[0.04em] text-text-secondary">
              Graphite, Titanium, Midnight · US sizes [6–13]
            </span>
          </div>
        </Container>
      </section>

      {/* ANATOMY */}
      <section className="border-t border-white/5 bg-card py-24 md:py-28">
        <Container className="flex flex-wrap items-center gap-16">
          <Reveal className="flex max-w-[420px] flex-[1_1_340px] flex-col gap-4">
            <Eyebrow>What&apos;s inside</Eyebrow>
            <h2 className={headingClass}>Five layers, [N] grams</h2>
            <p className={ledeClass}>
              Every component sits inside a ring thinner than most wedding
              bands. Nothing protrudes, nothing blinks.
            </p>
          </Reveal>
          <div
            className="flex min-w-0 flex-[2_1_560px] flex-col"
            aria-label="Exploded view of the ring's layers"
          >
            {layers.map((layer, i) => (
              <Reveal
                key={layer.title}
                delay={0.06 * i}
                className={cn("flex items-center", i > 0 && "-mt-[18px]")}
              >
                <div
                  className={cn(
                    "h-[62px] w-[200px] flex-none rounded-[50%] border-[12px] sm:h-[84px] sm:w-[280px]",
                    layer.plate,
                  )}
                />
                <span
                  aria-hidden="true"
                  className="h-px min-w-6 flex-1 bg-linear-to-r from-accent-blue-light to-surface-border"
                />
                <div className="flex flex-[0_1_260px] flex-col gap-0.5 pl-4">
                  <span className="text-base font-semibold text-white">{layer.title}</span>
                  <span className="text-sm text-[#9a9aa0]">{layer.body}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* SIGNALS */}
      <section className="py-24 md:py-28">
        <Container className="flex flex-col gap-14">
          <Reveal>
            <SectionHeader
              eyebrow="What Core senses"
              title="Four signals that add up to focus"
              lede="No single signal tells you much. Together they show when your mind is sharp, strained or spent."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {signals.map((s, i) => (
              <Reveal key={s.title} delay={0.06 * i} className={cn(cardClass, "flex flex-col gap-5 p-7")}>
                <svg viewBox="0 0 220 64" preserveAspectRatio="none" className="h-16 w-full" aria-hidden="true">
                  {s.art}
                </svg>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className={bodyClass}>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* APP */}
      <section className="overflow-hidden border-t border-white/5 bg-card py-24 md:py-28">
        <Container className="flex flex-col items-center gap-16">
          <Reveal>
            <SectionHeader
              align="center"
              eyebrow="The Core app"
              title="The ring does the work. The app tells the story."
              lede="Open it when you want to: a morning forecast, a live session view and a weekly report you'll actually read."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <AppScreens />
          </Reveal>
        </Container>
      </section>

      {/* SPECS */}
      <section id="specs" className="scroll-mt-24 py-24 md:py-28">
        <Container className="flex flex-wrap gap-x-20 gap-y-12">
          <Reveal className="flex flex-[1_1_280px] flex-col gap-4">
            <Eyebrow>Tech specs</Eyebrow>
            <h2 className={headingClass}>The details</h2>
            <p className={ledeClass}>
              Everything that goes into a ring you can wear around the clock.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 flex-[2_1_600px]">
            <table className="w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.55]">
              <thead>
                <tr>
                  <th scope="col" className="w-[32%] pb-[18px] pr-6 font-mono text-xs font-medium uppercase tracking-[0.1em] text-text-secondary">
                    Spec
                  </th>
                  <th scope="col" className="pb-[18px] font-mono text-xs font-medium uppercase tracking-[0.1em] text-text-secondary">
                    Detail
                  </th>
                </tr>
              </thead>
              <tbody>
                {specs.map(([k, v], i) => {
                  const last = i === specs.length - 1;
                  return (
                    <tr key={k}>
                      <th
                        scope="row"
                        className={cn(
                          "py-[18px] pr-6 align-top font-medium text-white",
                          !last && "border-b border-[#26262a]",
                          i === 0 && "border-t border-[#26262a]",
                        )}
                      >
                        {k}
                      </th>
                      <td
                        className={cn(
                          "py-[18px] align-top text-muted",
                          !last && "border-b border-[#26262a]",
                          i === 0 && "border-t border-[#26262a]",
                        )}
                      >
                        {v}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      {/* IN THE BOX */}
      <section className="pb-24 md:pb-28">
        <Container className="flex flex-col gap-8">
          <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-white">In the box</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inTheBox.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * i} className={cn(cardClass, "flex items-center gap-4 p-[22px]")}>
                <span className="flex size-12 flex-none items-center justify-center rounded-[14px] border border-[#2a2d33] bg-[#16181c]">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-[22px]"
                    fill="none"
                    stroke="#5aa9ff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </span>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-white">{item.title}</span>
                  <span className="text-[13.5px] text-[#9a9aa0]">{item.body}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-28">
        <Container>
          <Reveal className={cn(cardClass, "flex flex-wrap items-center justify-between gap-8 rounded-[28px] p-8 md:p-12")}>
            <div className="flex max-w-[560px] flex-col gap-2.5">
              <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
                Not sure about your size?
              </h2>
              <p className={cn(bodyClass, "text-base")}>
                We&apos;ll send a free sizing kit before your ring ships. Wear a
                sample for a day, then confirm in the app.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/preorder">Claim your Core</ButtonLink>
              <ButtonLink href="/preorder" variant="ghost">
                Order a sizing kit
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
