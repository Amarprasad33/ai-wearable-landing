"use client";

import { useState, type FormEvent } from "react";
import { buttonClass, cardClass, cn } from "../ui";

const field =
  "w-full rounded-[11px] border border-surface-border bg-[#141416] px-3.5 text-[15px] text-white transition-colors placeholder:text-[#7d7d84] hover:border-[#3a3a40] focus:border-transparent focus:outline-2 focus:outline-offset-1 focus:outline-accent-blue-light";

const labelClass = "text-[13.5px] font-medium text-zinc-300";

/** No backend yet: submitting validates and shows a confirmation. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(cardClass, "flex min-w-0 flex-[1_1_460px] flex-col gap-5 rounded-3xl bg-[rgba(15,15,17,0.92)] p-7 md:p-9")}
    >
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
        Send us a message
      </h2>

      {sent ? (
        <p role="status" className="rounded-[11px] border border-[#1d3550] bg-[#0f1724] px-4 py-4 text-[15px] leading-relaxed text-[#cfe6ff]">
          Thanks, your message is in. We usually reply within [one business
          day].
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="ct-name" className={labelClass}>Name</label>
              <input id="ct-name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={cn(field, "h-12")} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="ct-email" className={labelClass}>Email</label>
              <input id="ct-email" name="email" type="email" autoComplete="email" required placeholder="you@work.com" className={cn(field, "h-12")} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="ct-topic" className={labelClass}>Topic</label>
            <select
              id="ct-topic"
              name="topic"
              className={cn(
                field,
                "h-12 appearance-none bg-[linear-gradient(45deg,transparent_50%,#9a9aa0_50%),linear-gradient(135deg,#9a9aa0_50%,transparent_50%)] bg-[position:calc(100%-20px)_21px,calc(100%-15px)_21px] bg-[size:5px_5px,5px_5px] bg-no-repeat",
              )}
            >
              <option>An order or preorder</option>
              <option>Sizing and fit</option>
              <option>Core for Teams</option>
              <option>Press</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="ct-msg" className={labelClass}>Message</label>
            <textarea id="ct-msg" name="message" required placeholder="How can we help?" className={cn(field, "h-[148px] resize-y py-3 leading-normal")} />
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[13px] text-text-secondary">
              We&apos;ll only use your email to reply.
            </span>
            <button type="submit" className={buttonClass("primary", "h-12 rounded-[11px] px-5")}>
              Send message
            </button>
          </div>
        </>
      )}
    </form>
  );
}
