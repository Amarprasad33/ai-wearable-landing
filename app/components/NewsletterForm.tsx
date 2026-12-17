"use client";

import { useId, useState, type FormEvent } from "react";
import { cn } from "./ui";

/**
 * Email capture used in the footer and on /resources.
 * No backend is wired yet: submitting only shows a confirmation.
 */
export default function NewsletterForm({
  label,
  size = "md",
  className,
}: {
  label: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const id = useId();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  const h = size === "lg" ? "h-12" : "h-11";

  return (
    <form onSubmit={onSubmit} className={cn("flex flex-col gap-2.5", className)}>
      <label htmlFor={id} className="text-[13px] text-zinc-300">
        {label}
      </label>
      {sent ? (
        <p role="status" className={cn("flex items-center text-sm text-link", h)}>
          Thanks. Watch your inbox for the next issue.
        </p>
      ) : (
        <div className="flex gap-2">
          <input
            id={id}
            type="email"
            required
            autoComplete="email"
            placeholder="you@work.com"
            className={cn(
              "min-w-0 flex-1 rounded-[10px] border border-surface-border bg-[#141416] px-3.5 text-sm text-white placeholder:text-[#7d7d84] focus:outline-2 focus:outline-offset-1 focus:outline-accent-blue-light",
              h,
            )}
          />
          <button
            type="submit"
            className={cn(
              "inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-[linear-gradient(180deg,#0171E5,#0160C8)] px-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(236,244,254,0.35)] transition-transform active:scale-[0.97]",
              h,
            )}
          >
            Subscribe
          </button>
        </div>
      )}
    </form>
  );
}
