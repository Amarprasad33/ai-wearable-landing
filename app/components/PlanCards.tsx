import type { ReactNode } from "react";
import { ButtonLink, CheckList, bodyClass, cardClass, cn } from "./ui";

export const coreFeatures = [
  "Real-time cognitive tracking",
  "Adaptive focus modes and haptic nudges",
  "Notification shield on your phone",
  "Daily recovery summary",
];

export const proFeatures = [
  "Everything in Core",
  "Shield on your laptop and desktop",
  "Neural recovery reports with trends",
  "AI focus coach and weekly plan",
  "Calendar and tool integrations",
];

export const teamFeatures = [
  "Core + Pro for every member",
  "Team quiet hours",
  "Aggregate, anonymous insights",
  "Volume pricing and invoicing",
];

export function RecommendedTag() {
  return (
    <span className="inline-flex h-6 items-center rounded-full border border-[#1368c0] bg-[#0c2845] px-2.5 font-mono text-[11px] tracking-[0.08em] text-[#8fc4ff]">
      RECOMMENDED
    </span>
  );
}

export function PlanCard({
  name,
  tag,
  description,
  price,
  priceNote,
  cta,
  features,
  featured = false,
  priceMinHeight = false,
}: {
  name: string;
  tag?: ReactNode;
  description: string;
  price: ReactNode;
  priceNote?: ReactNode;
  cta: { label: string; href: string };
  features: string[];
  featured?: boolean;
  priceMinHeight?: boolean;
}) {
  return (
    <div
      className={cn(
        cardClass,
        "flex h-full flex-col gap-7 rounded-3xl p-8",
        featured &&
          "border-[rgba(59,154,255,0.38)] bg-[linear-gradient(180deg,#0f1724_0%,#0f0f11_55%)] shadow-[inset_0_1px_0_rgba(143,196,255,0.12),0_30px_60px_-30px_rgba(1,113,229,0.45)]",
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold text-white">{name}</h3>
          {tag}
        </div>
        <p className={bodyClass}>{description}</p>
      </div>
      <div className={cn("flex flex-col gap-1", priceMinHeight && "min-h-[84px]")}>
        {price}
        {priceNote}
      </div>
      <ButtonLink
        href={cta.href}
        variant={featured ? "primary" : "ghost"}
        className="w-full"
      >
        {cta.label}
      </ButtonLink>
      <CheckList items={features} />
    </div>
  );
}

export function Price({
  amount,
  suffix,
  suffixClass = "text-text-secondary",
  size = "md",
}: {
  amount: string;
  suffix?: ReactNode;
  suffixClass?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
      <span
        className={cn(
          "font-semibold tracking-[-0.03em] text-white",
          size === "lg" ? "text-5xl" : "text-[44px]",
        )}
      >
        {amount}
      </span>
      {suffix ? <span className={cn("text-[15px]", suffixClass)}>{suffix}</span> : null}
    </div>
  );
}
