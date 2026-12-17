import type { ReactNode } from "react";
import { cn } from "../ui";

function Phone({
  caption,
  highlighted = false,
  screenClassName,
  children,
}: {
  caption: string;
  highlighted?: boolean;
  screenClassName?: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-center gap-[18px]">
      <div
        className={cn(
          "h-[548px] w-[264px] flex-none rounded-[42px] border bg-[#1b1b1e] p-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]",
          highlighted ? "border-[rgba(59,154,255,0.3)]" : "border-[#2c2c31]",
        )}
      >
        <div
          className={cn(
            "flex h-full w-full flex-col gap-4 overflow-hidden rounded-[34px] bg-[#09090a] px-5 pb-5 pt-7",
            screenClassName,
          )}
        >
          {children}
        </div>
      </div>
      <figcaption className="text-sm text-[#9a9aa0]">{caption}</figcaption>
    </figure>
  );
}

const panel = "rounded-[18px] border border-[#222226] bg-[#131316]";
const label = "font-mono text-[10.5px] tracking-[0.08em] text-text-secondary";

export default function AppScreens() {
  return (
    <div className="flex flex-wrap justify-center gap-8" aria-label="Core app screens">
      <Phone caption="Morning forecast">
        <div className="flex items-baseline justify-between">
          <span className="text-[22px] font-semibold text-white">Today</span>
          <span className="font-mono text-[11px] text-text-secondary">TUE 14</span>
        </div>
        <div className={cn(panel, "flex items-center gap-4 p-4")}>
          <svg viewBox="0 0 64 64" className="size-16" aria-hidden="true">
            <circle cx="32" cy="32" r="27" fill="none" stroke="#1f2a37" strokeWidth="6" />
            <circle
              cx="32"
              cy="32"
              r="27"
              fill="none"
              stroke="#3b9aff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="139 170"
              transform="rotate(-90 32 32)"
            />
            <text
              x="32"
              y="37"
              textAnchor="middle"
              fill="#fff"
              fontSize="16"
              fontWeight="600"
            >
              82
            </text>
          </svg>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold text-white">Ready to focus</span>
            <span className="text-[12.5px] text-[#9a9aa0]">Slept 7 h 40 m</span>
          </div>
        </div>
        <div className={cn(panel, "flex flex-col gap-2.5 p-4")}>
          <span className={label}>FOCUS FORECAST</span>
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="h-20 w-full" aria-hidden="true">
            <rect x="52" y="0" width="44" height="80" fill="#3b9aff" opacity="0.1" />
            <path
              d="M0 60 C20 58 30 40 50 24 S80 14 96 22 S130 60 150 58 S180 40 200 44"
              fill="none"
              stroke="#3b9aff"
              strokeWidth="2"
            />
          </svg>
          <div className="flex justify-between font-mono text-[10px] text-[#7d7d84]">
            <span>8A</span>
            <span>11A</span>
            <span>2P</span>
            <span>5P</span>
          </div>
          <span className="text-[13px] text-zinc-300">Sharpest window: 9:30 to 11:45</span>
        </div>
        <div className={cn(panel, "flex flex-col gap-2 px-4 py-3.5")}>
          <span className={label}>PLAN</span>
          <span className="text-[13px] text-zinc-300">
            Deep work 9:30 · Walk 11:45 · Admin 2:00
          </span>
        </div>
      </Phone>

      <Phone
        caption="Live session"
        highlighted
        screenClassName="bg-[radial-gradient(80%_50%_at_50%_30%,#0d1c30,#09090a_70%)]"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.08em] text-[#8fb8e8]">
            DEEP WORK
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#8fc4ff]">
            <span className="size-1.5 rounded-full bg-accent-blue-light" />
            Live
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5 pb-3 pt-7">
          <span className="font-mono text-[52px] tracking-[-0.02em] tabular-nums text-white">
            47:12
          </span>
          <span className="text-[13px] text-[#9a9aa0]">Focus is strong. Keep going.</span>
        </div>
        <div className="flex flex-col gap-2.5 rounded-[18px] border border-[#222226] bg-[rgba(19,19,22,0.9)] p-3.5">
          <div className="flex justify-between">
            <span className="text-[13px] font-semibold text-white">Shield</span>
            <span className="font-mono text-xs text-[#8fc4ff]">14 held</span>
          </div>
          {[
            ["Team chat", "8"],
            ["Inbox", "5"],
            ["Calendar", "1"],
          ].map(([name, n]) => (
            <div key={name} className="flex justify-between text-[12.5px] text-muted">
              <span>{name}</span>
              <span className="font-mono">{n}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex h-11 items-center justify-center rounded-xl border border-surface-border bg-surface text-sm font-medium text-foreground">
          End session
        </div>
      </Phone>

      <Phone caption="Weekly report">
        <div className="flex items-baseline justify-between">
          <span className="text-[22px] font-semibold text-white">This week</span>
          <span className="font-mono text-[11px] text-text-secondary">W50</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[30px] text-white">18 h 40 m</span>
          <span className="text-[12.5px] text-[#9a9aa0]">deep work, up 2 h on last week</span>
        </div>
        <div className={cn(panel, "flex flex-col gap-2.5 p-4")}>
          <div className="flex h-[110px] items-end justify-between gap-2" aria-hidden="true">
            {[
              [55, "#24476e"],
              [92, "#3b9aff"],
              [48, "#24476e"],
              [86, "#3b9aff"],
              [62, "#24476e"],
              [18, "#1f2a37"],
              [10, "#1f2a37"],
            ].map(([h, c], i) => (
              <span
                key={i}
                className="flex-1 rounded"
                style={{ height: `${h}%`, background: c as string }}
              />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#7d7d84]">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5 rounded-[18px] border border-[#1d3550] bg-[#0f1724] px-4 py-3.5">
          <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#8fb8e8]">INSIGHT</span>
          <span className="text-[13px] leading-normal text-zinc-300">
            Tuesday and Thursday mornings are your best. Protect them next week.
          </span>
        </div>
      </Phone>
    </div>
  );
}
