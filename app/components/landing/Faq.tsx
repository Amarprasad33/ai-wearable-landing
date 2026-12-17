"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import Reveal from "../Reveal";
import { Container, Eyebrow, bodyClass, headingClass, ledeClass } from "../ui";

const faqs = [
  {
    q: "Does Core read my thoughts?",
    a: "No. Core estimates cognitive load from physiological signals like heart-rate variability, skin temperature and electrodermal activity. It never records audio, your location or what's on your screen.",
  },
  {
    q: "Do I need a subscription?",
    a: "No. Tracking, focus modes, the phone shield and your daily summary work without one. Pro adds the AI coach, deeper recovery reports and the shield on your computer.",
  },
  {
    q: "How do I find my size?",
    a: "We send a free sizing kit before your ring ships. Wear a sample for a day, then confirm your size in the app.",
  },
  {
    q: "What does Core work with?",
    a: "Core pairs with iPhone (iOS 16 or later) and Android (12 or later). The desktop shield runs on macOS and Windows.",
  },
  {
    q: "How long does the battery last?",
    a: "About 7 days on a charge. The dock tops it up to full in roughly an hour.",
  },
  {
    q: "When will my ring ship?",
    a: "Preorders ship in March 2027, in the order they were placed. You can change your finish or size until then.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section id="faq" className="scroll-mt-24 border-t border-white/5 py-24 md:py-28">
      <Container className="flex flex-wrap gap-x-20 gap-y-12">
        <Reveal className="flex flex-[1_1_300px] flex-col gap-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={headingClass}>Questions, answered</h2>
          <p className={ledeClass}>
            Can&apos;t find what you&apos;re looking for?{" "}
            <Link href="/contact" className="text-link hover:text-link-hover">
              Talk to a human
            </Link>
            .
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex-[2_1_560px] border-t border-surface-border">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <div key={item.q} className="border-b border-surface-border">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-11 w-full items-center justify-between gap-4 py-[22px] text-left text-[17px] font-medium text-white transition-colors hover:text-[#cfe6ff]"
                  >
                    <span>{item.q}</span>
                    <Plus
                      aria-hidden="true"
                      className="size-5 flex-none text-text-secondary transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                      style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      key="panel"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className={`${bodyClass} pb-6 pr-10`}>{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
