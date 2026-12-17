import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { RotateCcw, Shield } from "lucide-react";
import Reveal from "../components/Reveal";
import PricingPlans from "../components/pricing/PricingPlans";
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
  title: "Pricing",
  description:
    "Buy the ring once and keep every core feature. Add Pro when you want an AI coach in your corner.",
};

type Cell = boolean | string;
type Group = { title: string; rows: [string, Cell, Cell, Cell][] };

const groups: Group[] = [
  {
    title: "Tracking and focus",
    rows: [
      ["Real-time cognitive tracking", true, true, true],
      ["Adaptive focus modes", true, true, true],
      ["Haptic nudges", true, true, true],
      ["AI focus coach and weekly plan", false, true, true],
    ],
  },
  {
    title: "Shield",
    rows: [
      ["Phone notification shield", true, true, true],
      ["Laptop and desktop shield", false, true, true],
      ["Team quiet hours", false, false, true],
    ],
  },
  {
    title: "Insights",
    rows: [
      ["Daily recovery summary", true, true, true],
      ["Neural recovery reports with trends", false, true, true],
      ["Calendar and tool integrations", false, true, true],
      ["Aggregate, anonymous team insights", false, false, true],
    ],
  },
  {
    title: "Hardware and support",
    rows: [
      ["Free sizing kit", true, true, true],
      ["Warranty", "[2] years", "[2] years", "[3] years"],
      ["Support", "Email", "Priority", "Dedicated manager"],
    ],
  },
];

const guarantees: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Free sizing kit",
    body: "Find your fit before your ring ships.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="5" />
      </svg>
    ),
  },
  {
    title: "[30]-day returns",
    body: "Not for you? Send it back for a full refund.",
    icon: <RotateCcw className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />,
  },
  {
    title: "[2]-year warranty",
    body: "Covers the ring, the dock and the battery.",
    icon: <Shield className="size-[22px]" strokeWidth={1.7} aria-hidden="true" />,
  },
];

const faqs = [
  {
    q: "Can I cancel Pro anytime?",
    a: "Yes. Cancel in the app and Pro stays active until the end of your billing period. Your ring keeps every Core feature.",
  },
  {
    q: "Are the first [3] months of Pro free?",
    a: "Yes. Every Core + Pro order includes them. We'll remind you a week before your first charge.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "Your history stays in your account. Export it or delete it whenever you like.",
  },
];

function CellContent({ value }: { value: Cell }) {
  if (value === true) return <CheckIcon label="Included" />;
  if (value === false)
    return (
      <span className="text-[#4a4a50]" aria-label="Not included">
        —
      </span>
    );
  return <>{value}</>;
}

function CompareTable({ group }: { group: Group }) {
  const cell = "border-b border-[#222226] px-4 py-4 align-middle";
  return (
    <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-[15px] leading-normal">
      <thead>
        <tr>
          <th scope="col" className="w-[46%] border-b border-[#2e2e33] pb-3.5 pr-4 text-[15px] font-semibold text-white">
            {group.title}
          </th>
          <th scope="col" className="w-[18%] border-b border-[#2e2e33] px-4 pb-3.5 text-[13px] font-medium text-text-secondary">
            Core
          </th>
          <th scope="col" className="w-[18%] border-b border-[#2e2e33] px-4 pb-3.5 text-[13px] font-medium text-[#8fc4ff]">
            Core + Pro
          </th>
          <th scope="col" className="w-[18%] border-b border-[#2e2e33] px-4 pb-3.5 text-[13px] font-medium text-text-secondary">
            Teams
          </th>
        </tr>
      </thead>
      <tbody>
        {group.rows.map(([label, core, pro, teams], i) => {
          const last = i === group.rows.length - 1;
          const c = cn(cell, last && "border-b-0");
          return (
            <tr key={label}>
              <th scope="row" className={cn(c, "pl-0 font-normal text-zinc-300")}>
                {label}
              </th>
              <td className={cn(c, "text-muted")}>
                <CellContent value={core} />
              </td>
              <td className={cn(c, "bg-[rgba(59,154,255,0.05)] text-muted")}>
                <CellContent value={pro} />
              </td>
              <td className={cn(c, "text-muted")}>
                <CellContent value={teams} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* HEADER + PLANS */}
      <section className="pb-24 pt-40 md:pb-28 md:pt-[172px]">
        <Container className="flex flex-col items-center gap-10">
          <Reveal className="flex max-w-[720px] flex-col items-center gap-5 text-center">
            <Eyebrow>Pricing</Eyebrow>
            <h1 className="text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.042em] text-white md:text-[60px]">
              Own the ring. Choose your depth.
            </h1>
            <p className={cn(ledeClass, "max-w-[540px]")}>
              Every Core works on its own, no subscription required. Add Pro
              when you want an AI coach in your corner.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="w-full">
            <PricingPlans />
          </Reveal>

          <Reveal
            delay={0.15}
            className="mt-4 grid w-full grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#222226] bg-[#222226] md:grid-cols-3"
          >
            {guarantees.map((g) => (
              <div key={g.title} className="flex items-start gap-3.5 bg-[#121214] p-6">
                <span className="flex-none text-link">{g.icon}</span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-semibold text-white">{g.title}</span>
                  <span className="text-sm text-[#9a9aa0]">{g.body}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* COMPARE */}
      <section className="border-t border-white/5 bg-card py-24 md:py-28">
        <Container className="flex flex-col gap-12">
          <Reveal className="flex flex-col gap-4">
            <Eyebrow>Compare plans</Eyebrow>
            <h2 className={headingClass}>Every feature, side by side</h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-12 overflow-x-auto">
            {groups.map((group) => (
              <CompareTable key={group.title} group={group} />
            ))}
          </Reveal>
        </Container>
      </section>

      {/* BILLING FAQ */}
      <section className="py-24 md:py-28">
        <Container className="flex flex-col gap-12">
          <h2 className={headingClass}>Billing questions</h2>
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={0.05 * i} className="flex flex-col gap-2.5 border-t border-surface-border pt-6">
                <h3 className="text-[17px] font-semibold text-white">{f.q}</h3>
                <p className={bodyClass}>{f.a}</p>
              </Reveal>
            ))}
            <Reveal delay={0.15} className="flex flex-col gap-2.5 border-t border-surface-border pt-6">
              <h3 className="text-[17px] font-semibold text-white">Can I buy Core for my team?</h3>
              <p className={bodyClass}>
                Yes. Teams get volume pricing, invoicing and guided onboarding.{" "}
                <Link href="/contact" className="text-link hover:text-link-hover">
                  Talk to sales
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-28">
        <Container>
          <Reveal className={cn(cardClass, "flex flex-wrap items-center justify-between gap-8 rounded-[28px] p-8 md:p-12")}>
            <div className="flex max-w-[560px] flex-col gap-2.5">
              <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
                Ready when you are
              </h2>
              <p className={cn(bodyClass, "text-base")}>
                Reserve your ring today. It ships in [Month 2027], and Pro
                billing starts [3] months after it arrives.
              </p>
            </div>
            <ButtonLink href="/preorder">Claim your Core</ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
