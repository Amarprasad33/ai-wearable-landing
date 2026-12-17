import type { Metadata } from "next";
import Reveal from "../components/Reveal";
import {
  ButtonLink,
  CheckIcon,
  Container,
  Eyebrow,
  bodyClass,
  cardClass,
  cn,
  headingClass,
  ledeClass,
} from "../components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Core started with a simple frustration: the tools meant to make us productive were the ones breaking our focus.",
};

const principles = [
  {
    n: "01",
    title: "Calm by default",
    body: "No screen, no feed, no streaks. Core speaks only when it helps, and it speaks quietly.",
  },
  {
    n: "02",
    title: "Your mind stays yours",
    body: "Signals are processed on-device. We never sell or share data about your attention.",
  },
  {
    n: "03",
    title: "Science before features",
    body: "Every model we ship is tested against lab-grade EEG in our own studies before it reaches your hand.",
  },
  {
    n: "04",
    title: "Built to last",
    body: "Titanium that survives years of wear, and software updates for at least 5 years.",
  },
];

const roadmap = [
  {
    status: "done" as const,
    when: "JAN 2026",
    title: "Working prototype",
    body: "A 3D-printed band that spotted deep focus from heart-rate variability alone.",
  },
  {
    status: "done" as const,
    when: "JUL 2026",
    title: "Pilot with early testers",
    body: "200 people wore Core for six weeks. Their feedback shaped the shield.",
  },
  {
    status: "now" as const,
    when: "NOW",
    title: "Preorders open",
    body: "Reserve your ring and get a free sizing kit before it ships.",
  },
  {
    status: "next" as const,
    when: "MAR 2027",
    title: "First rings ship",
    body: "In the order preorders were placed.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-24 pt-44 md:pb-28 md:pt-[196px]">
        <div className="dither dither-right" aria-hidden="true" />
        <Container className="relative">
          <Reveal className="flex flex-col gap-7">
            <Eyebrow>About Core</Eyebrow>
            <h1 className="max-w-[900px] text-balance text-[46px] font-semibold leading-none tracking-[-0.045em] text-white md:text-[76px]">
              We build for the hours that matter.
            </h1>
            <p className={cn(ledeClass, "max-w-[560px] text-[19px]")}>
              Core started with a simple frustration: the tools meant to make
              us productive were the ones breaking our focus. So we built
              something with no screen at all.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* MANIFESTO */}
      <section className="border-t border-white/5 bg-card py-24 md:py-28">
        <Container>
          <Reveal>
            <p className="max-w-[1000px] text-pretty text-[28px] font-medium leading-tight tracking-[-0.03em] text-[#6e6e75] md:text-[40px]">
              Your phone wants your attention. Your laptop wants your
              attention. Every app on both of them wants your attention.{" "}
              <span className="text-white">
                Core is the one device that wants you to have it back.
              </span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* PRINCIPLES */}
      <section className="py-24 md:py-28">
        <Container className="flex flex-col gap-14">
          <Reveal className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>What we believe</Eyebrow>
            <h2 className={headingClass}>Four rules we design by</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.n} delay={0.06 * i} className={cn(cardClass, "flex flex-col gap-3.5 p-8")}>
                <span className="font-mono text-[13px] text-link">{p.n}</span>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">{p.title}</h3>
                <p className={bodyClass}>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ROADMAP */}
      <section className="border-t border-white/5 bg-card py-24 md:py-28">
        <Container className="flex flex-col gap-14">
          <Reveal className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>Where we are</Eyebrow>
            <h2 className={headingClass}>From prototype to your hand</h2>
          </Reveal>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={0.06 * i}
                className={cn(
                  "flex flex-col gap-3.5 border-t-2 pt-6",
                  step.status === "next" ? "border-surface-border" : "border-accent-blue-light",
                )}
              >
                {step.status === "done" ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.06em] text-[#8fc4ff]">
                    <CheckIcon className="mt-0 size-3.5 text-[#8fc4ff]" />
                    {step.when}
                  </span>
                ) : step.status === "now" ? (
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-white">
                    <span className="size-[7px] rounded-full bg-accent-blue-light shadow-[0_0_10px_#3b9aff]" />
                    {step.when}
                  </span>
                ) : (
                  <span className="font-mono text-xs tracking-[0.06em] text-text-secondary">
                    {step.when}
                  </span>
                )}
                <h3 className="text-[19px] font-semibold text-white">{step.title}</h3>
                <p className={bodyClass}>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* CAREERS */}
      <section id="careers" className="scroll-mt-24 py-24 md:py-28">
        <Container>
          <Reveal className={cn(cardClass, "flex flex-wrap items-center justify-between gap-8 rounded-[28px] px-8 py-12 md:px-12 md:py-14")}>
            <div className="flex max-w-[600px] flex-col gap-3">
              <Eyebrow>Careers</Eyebrow>
              <h2 className="text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
                Help us protect attention
              </h2>
              <p className={cn(bodyClass, "text-base")}>
                We&apos;re a small team of hardware, ML and design people. If
                you care about focus, we&apos;d like to meet you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">See open roles</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
