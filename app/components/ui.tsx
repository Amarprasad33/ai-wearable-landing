import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-6", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.1em] text-link",
        className,
      )}
    >
      {children}
    </span>
  );
}

export const headingClass =
  "text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-balance text-white md:text-5xl";

export const ledeClass = "text-[17px] leading-relaxed text-muted text-pretty";

export const bodyClass = "text-[15px] leading-relaxed text-muted text-pretty";

/** Raised card surface (see .surface in globals.css). */
export const cardClass = "surface rounded-[20px]";

const buttonBase =
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-[18px] text-[15px] font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue-light";

export const buttonVariants = {
  primary:
    "text-white bg-[linear-gradient(180deg,#0171E5,#0160C8)] shadow-[inset_0_1px_0_rgba(236,244,254,0.35),0_8px_24px_-10px_rgba(1,113,229,0.8)] hover:shadow-[inset_0_1px_0_rgba(236,244,254,0.45),0_10px_30px_-8px_rgba(1,113,229,0.95)]",
  // Translucent so it reads one step above whatever it sits on (page or card).
  ghost:
    "text-foreground bg-white/[0.045] border border-white/10 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.16]",
} as const;

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof buttonVariants;
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonBase, buttonVariants[variant], className)}
      {...props}
    />
  );
}

export function buttonClass(
  variant: keyof typeof buttonVariants = "primary",
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], className);
}

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-11 items-center gap-2 text-[15px] font-medium text-link transition-colors hover:text-link-hover",
        className,
      )}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}

export function CheckIcon({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-[18px] flex-none text-accent-blue-light", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function CheckList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-3.5 text-[15px] text-zinc-300", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckIcon className="mt-0.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "split",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "split" | "center" | "left";
  className?: string;
}) {
  if (align === "center") {
    return (
      <div
        className={cn(
          "mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center",
          className,
        )}
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={headingClass}>{title}</h2>
        {lede ? <p className={ledeClass}>{lede}</p> : null}
      </div>
    );
  }
  if (align === "left") {
    return (
      <div className={cn("flex max-w-[640px] flex-col gap-4", className)}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={headingClass}>{title}</h2>
        {lede ? <p className={ledeClass}>{lede}</p> : null}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-6",
        className,
      )}
    >
      <div className="flex max-w-[640px] flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={headingClass}>{title}</h2>
      </div>
      {lede ? <p className={cn(ledeClass, "max-w-[400px]")}>{lede}</p> : null}
    </div>
  );
}
