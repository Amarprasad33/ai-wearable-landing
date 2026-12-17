import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BatteryMedium, Lock, Play } from "lucide-react";
import Reveal from "../components/Reveal";
import NewsletterForm from "../components/NewsletterForm";
import SpotlightCard from "../components/SpotlightCard";
import {
  ArrowLink,
  Container,
  Eyebrow,
  bodyClass,
  cardClass,
  cn,
  headingClass,
  ledeClass,
} from "../components/ui";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Research notes, setup guides and field notes from the Core team.",
};

const topics = ["All", "Science", "Guides", "Field notes", "Product updates"];

const coverBase =
  "surface-well relative aspect-video overflow-hidden border-b border-white/[0.06]";

// Hover: the art zooms inside its well; the card itself stays put (no lift
// under the cursor, so no hover flicker at the edges).
const coverArt =
  "absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/spot:scale-[1.04]";

const calendarCells = [
  0, 0, 2, 0, 1, 0, 0,
  1, 0, 0, 2, 0, 0, 0,
  0, 2, 0, 0, 0, 1, 0,
  0, 0, 1, 0, 2, 0, 0,
];

const articles: { meta: string; title: string; body: string; cover: ReactNode }[] = [
  {
    meta: "Guides · 4 min read",
    title: "Set up your first focus mode",
    body: "Pick a trigger, choose what to hold, and let Core learn the rest over your first week.",
    cover: (
      <>
        <span className="absolute size-[200px] rounded-full border border-[rgba(59,130,246,0.14)]" />
        <span className="absolute size-[140px] rounded-full border border-[rgba(59,130,246,0.28)]" />
        <span className="absolute size-[84px] rounded-full border border-[rgba(59,130,246,0.5)]" />
        <span className="size-10 rounded-full border-2 border-[#3b82f6] bg-[rgba(59,130,246,0.2)] shadow-[0_0_30px_rgba(59,130,246,0.45)]" />
      </>
    ),
  },
  {
    meta: "Science · 5 min read",
    title: "Cognitive load, explained in five minutes",
    body: "What it is, why it builds up through the day, and why one more tab costs more than you think.",
    cover: (
      <svg viewBox="0 0 340 120" preserveAspectRatio="none" className="h-[120px] w-full">
        <path d="M0 90 C40 88 60 40 100 38 S150 96 190 80 S250 20 290 28 S330 60 340 58" fill="none" stroke="#3b9aff" strokeWidth="2" />
        <path d="M0 90 C40 88 60 40 100 38 S150 96 190 80 S250 20 290 28 S330 60 340 58 V120 H0 Z" fill="#3b9aff" opacity="0.08" />
      </svg>
    ),
  },
  {
    meta: "Field notes · 7 min read",
    title: "A week of deep work with Core",
    body: "One engineer's diary of focus sessions, nudges ignored and the afternoon dip that never moved.",
    cover: (
      <div className="flex h-[55%] w-[70%] items-end gap-2.5">
        {[
          [45, "#24476e"],
          [90, "#3b9aff"],
          [60, "#24476e"],
          [100, "#3b9aff"],
          [70, "#24476e"],
          [20, "#1f2a37"],
          [12, "#1f2a37"],
        ].map(([h, c], i) => (
          <span key={i} className="flex-1 rounded" style={{ height: `${h}%`, background: c as string }} />
        ))}
      </div>
    ),
  },
  {
    meta: "Guides · 3 min read",
    title: "Pairing Core with your calendar",
    body: "Let Core block your sharpest hours before meetings can claim them.",
    cover: (
      <div className="grid grid-cols-[repeat(7,22px)] gap-1.5">
        {calendarCells.map((v, i) => (
          <span
            key={i}
            className="h-[22px] rounded-[5px]"
            style={{ background: v === 2 ? "#3b9aff" : v === 1 ? "#24476e" : "#1b1d22" }}
          />
        ))}
      </div>
    ),
  },
  {
    meta: "Product updates · 2 min read",
    title: "What's new in Core 1.2",
    body: "Smarter break nudges, a calmer weekly report and a faster first sync.",
    cover: (
      <span className="font-mono text-[64px] tracking-[-0.04em] text-white">v1.2</span>
    ),
  },
  {
    meta: "Science · 6 min read",
    title: "Why recovery beats willpower",
    body: "Pushing through a dip feels productive. The data on your next morning usually disagrees.",
    cover: <div className="dither dither-bottom" />,
  },
];

const help: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Getting started",
    body: "Pairing, first charge, first session",
    icon: <Play className="size-5" strokeWidth={1.8} />,
  },
  {
    title: "Sizing and fit",
    body: "Using the kit, swapping sizes",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="8" cy="12" r="4" />
        <circle cx="16" cy="12" r="5" />
      </svg>
    ),
  },
  {
    title: "Battery and charging",
    body: "The dock, battery health, care",
    icon: <BatteryMedium className="size-5" strokeWidth={1.8} />,
  },
  {
    title: "Privacy and data",
    body: "What stays on-device, exports",
    icon: <Lock className="size-5" strokeWidth={1.8} />,
  },
];


export default function ResourcesPage() {
  return (
    <>
      {/* HEADER */}
      <section className="pb-14 pt-40 md:pt-[172px]">
        <Container>
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>Resources</Eyebrow>
            <h1 className="max-w-[820px] text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.042em] text-white md:text-[60px]">
              Learn to protect your attention
            </h1>
            <p className={cn(ledeClass, "max-w-[540px]")}>
              Research notes, setup guides and field notes from the Core team.
            </p>
            <nav aria-label="Topics" className="mt-2 flex flex-wrap gap-2">
              {topics.map((t, i) => (
                <Link
                  key={t}
                  href="#articles"
                  aria-current={i === 0 ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-full border px-4 text-sm transition-colors",
                    i === 0
                      ? "border-foreground bg-foreground text-[#111]"
                      : "border-surface-border text-[#b4b4b9] hover:border-[#3a3a40] hover:text-white",
                  )}
                >
                  {t}
                </Link>
              ))}
            </nav>
          </Reveal>
        </Container>
      </section>

      {/* FEATURED */}
      <section className="pb-12">
        <Container>
          <Reveal>
            <SpotlightCard
              href="#"
              tone="neutral"
              className="flex flex-row flex-wrap overflow-hidden rounded-3xl"
            >
              <div className="surface-well relative min-h-[340px] flex-[1_1_520px] overflow-hidden border-white/[0.06] md:border-r">
                <div className={coverArt}>
                <div className="dither dither-center" aria-hidden="true" />
                <svg viewBox="0 0 520 200" preserveAspectRatio="none" className="relative h-[200px] w-full" aria-hidden="true">
                  <path
                    d="M0 120 H120 L132 104 L142 150 L154 64 L166 170 L178 92 L190 128 L200 116 H300 L312 100 L322 146 L334 70 L346 164 L358 96 L370 124 L380 116 H520"
                    fill="none"
                    stroke="#3b9aff"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    style={{ filter: "drop-shadow(0 0 8px rgba(59,154,255,0.6))" }}
                  />
                </svg>
                </div>
              </div>
              <div className="flex flex-[1_1_380px] flex-col justify-center gap-4 p-8 md:p-10">
                <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-text-secondary">
                  Featured · Science · 8 min read
                </span>
                <h2 className="text-balance text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
                  What your heart rate says about your focus
                </h2>
                <p className={cn(bodyClass, "text-base")}>
                  Heart-rate variability is one of the most reliable signals of
                  mental strain. Here&apos;s how Core reads it, and what it
                  can&apos;t tell you.
                </p>
                <span className="inline-flex items-center gap-2 text-[15px] font-medium text-link">
                  Read article
                  <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/spot:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </SpotlightCard>
          </Reveal>
        </Container>
      </section>

      {/* ARTICLES */}
      <section id="articles" className="scroll-mt-24 pb-24 md:pb-28">
        <Container className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={0.06 * (i % 3)} className="h-full">
              <SpotlightCard
                href="#"
                tone="neutral"
                className="flex h-full flex-col overflow-hidden rounded-[20px]"
              >
                <div className={coverBase} aria-hidden="true">
                  <div className={coverArt}>{a.cover}</div>
                </div>
                <div className="flex flex-col gap-2.5 px-6 pb-[26px] pt-[22px]">
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-text-secondary">
                    {a.meta}
                  </span>
                  <h3 className="text-balance text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-white">
                    {a.title}
                  </h3>
                  <p className={bodyClass}>{a.body}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* HELP CENTER */}
      <section id="help" className="scroll-mt-24 border-t border-white/5 bg-card py-24 md:py-28">
        <Container className="flex flex-col gap-12">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <Eyebrow>Help center</Eyebrow>
              <h2 className={headingClass}>Need a hand?</h2>
            </div>
            <ArrowLink href="/contact">Talk to support</ArrowLink>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {help.map((h, i) => (
              <Reveal key={h.title} delay={0.06 * i} className="h-full">
                <SpotlightCard
                  href="#"
                  tone="neutral"
                  className="flex h-full items-center gap-4 rounded-[20px] p-[22px]"
                >
                  <span className="flex size-11 flex-none items-center justify-center rounded-xl border border-[#1368c0] bg-[#0c2845] text-[#8fc4ff] transition-colors duration-200 group-hover/spot:border-[#3b8de6] group-hover/spot:bg-[#0f3360]" aria-hidden="true">
                    {h.icon}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[15px] font-semibold text-white">{h.title}</span>
                    <span className="text-[13.5px] text-[#9a9aa0]">{h.body}</span>
                  </span>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24 md:py-28">
        <Container>
          <Reveal
            className={cn(
              cardClass,
              "relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[28px] px-8 py-12 md:px-12 md:py-14",
            )}
          >
            <div className="dither dither-edge-right" aria-hidden="true" />
            <div className="relative flex max-w-[520px] flex-[1_1_380px] flex-col gap-3">
              <Eyebrow>The Flow Letter</Eyebrow>
              <h2 className="text-balance text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
                One email a month on focus and recovery
              </h2>
              <p className={cn(bodyClass, "text-base")}>
                New research, field notes and product news. No fluff, easy to
                unsubscribe.
              </p>
            </div>
            <NewsletterForm
              label="Work email"
              size="lg"
              className="relative max-w-[440px] flex-[1_1_360px]"
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
