import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Headphones, MessageCircle, Newspaper, Users } from "lucide-react";
import Reveal from "../components/Reveal";
import ContactForm from "../components/contact/ContactForm";
import { Container, Eyebrow, cn, ledeClass } from "../components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about sizing, an order or Core for your team? Talk to a human.",
};

const channels: {
  title: string;
  body: string;
  link: { label: string; href: string; external?: boolean };
  icon: ReactNode;
}[] = [
  {
    title: "Support",
    body: "Orders, sizing and anything not working",
    link: { label: "Email support", href: "mailto:support@example.com" },
    icon: <Headphones className="size-[18px]" strokeWidth={1.8} />,
  },
  {
    title: "Sales and teams",
    body: "Core for 10 or more people",
    link: { label: "Email sales", href: "mailto:sales@example.com" },
    icon: <Users className="size-[18px]" strokeWidth={1.8} />,
  },
  {
    title: "Press",
    body: "Interviews, review units and brand assets",
    link: { label: "Email press", href: "mailto:press@example.com" },
    icon: <Newspaper className="size-[18px]" strokeWidth={1.8} />,
  },
  {
    title: "Community",
    body: "Swap focus setups with other members",
    link: { label: "Join the Discord", href: "https://discord.com", external: true },
    icon: <MessageCircle className="size-[18px]" strokeWidth={1.8} />,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-40 md:pb-28 md:pt-[172px]">
        <div className="dither dither-left" aria-hidden="true" />
        <Container className="relative flex flex-wrap items-start gap-x-20 gap-y-14">
          <Reveal className="flex flex-[1_1_420px] flex-col gap-6">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="text-[44px] font-semibold leading-[1.04] tracking-[-0.042em] text-white md:text-[60px]">
              Talk to a human
            </h1>
            <p className={cn(ledeClass, "max-w-[460px]")}>
              Questions about sizing, an order or Core for your team? We
              usually reply within one business day.
            </p>
            <ul className="mt-4 flex flex-col border-t border-[#26262a]">
              {channels.map((c) => (
                <li key={c.title} className="flex items-start gap-4 border-b border-[#26262a] py-[22px]">
                  <span className="flex size-10 flex-none items-center justify-center rounded-[11px] border border-[#1368c0] bg-[#0c2845] text-[#8fc4ff]" aria-hidden="true">
                    {c.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-semibold text-white">{c.title}</span>
                    <span className="text-sm text-[#9a9aa0]">{c.body}</span>
                    {c.link.external ? (
                      <a
                        href={c.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 text-sm text-link hover:text-link-hover"
                      >
                        {c.link.label}
                      </a>
                    ) : (
                      <Link href={c.link.href} className="mt-1 text-sm text-link hover:text-link-hover">
                        {c.link.label}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="flex min-w-0 flex-[1_1_460px]">
            <ContactForm />
          </Reveal>
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[20px] border border-[#26262a] px-8 py-7">
            <span className="text-base text-zinc-300">Looking for a quick answer?</span>
            <div className="flex flex-wrap gap-6 text-[15px]">
              <Link href="/resources#help" className="text-link hover:text-link-hover">
                Help center
              </Link>
              <Link href="/#faq" className="text-link hover:text-link-hover">
                FAQ
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
