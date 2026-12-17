import Link from "next/link";
import { CoreLogo } from "../icons";
import NewsletterForm from "./NewsletterForm";

const columns = [
  {
    title: "Product",
    links: [
      { label: "The ring", href: "/product" },
      { label: "Pricing", href: "/pricing" },
      { label: "Preorder", href: "/preorder" },
      { label: "Sizing kit", href: "/preorder" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Resources", href: "/resources" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "/resources#help" },
      { label: "Shipping and returns", href: "#shipping" },
      { label: "Warranty", href: "#warranty" },
      { label: "Account", href: "#account" },
    ],
  },
];

const socials = [
  { label: "Twitter / X", href: "https://twitter.com" },
  { label: "Discord", href: "https://discord.com" },
  { label: "Instagram", href: "https://instagram.com" },
];

const linkClass =
  "text-sm text-muted transition-colors duration-200 hover:text-white";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full overflow-hidden border-t border-white/5 bg-[#0a0a0b]">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-8 pt-20">
        <div className="flex flex-wrap justify-between gap-14">
          {/* Left: Logo, description, newsletter */}
          <div className="flex max-w-[360px] flex-[1_1_300px] flex-col gap-5">
            <Link
              href="/"
              className="flex items-center gap-3 text-white"
              aria-label="Core home"
            >
              <CoreLogo className="size-[30px]" />
              <span className="text-xl font-semibold tracking-[-0.02em]">
                Core
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              World&apos;s first AI wearable built to protect your attention.
              Shield your flow state and achieve in hours what takes others
              days.
            </p>
            <NewsletterForm
              label="The Flow Letter: one email a month on focus and recovery."
              className="mt-1"
            />
          </div>

          {/* Right: Links */}
          <div className="grid flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-x-8 gap-y-10">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-5">
                <h3 className="text-sm font-medium text-white">{col.title}</h3>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-medium text-white">Socials</h3>
              <ul className="flex flex-col gap-3.5">
                {socials.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-6">
          <div className="h-px w-full bg-linear-to-r from-transparent via-(--accent-blue)/35 to-transparent" />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[13px] text-text-secondary">
              Copyright &copy; {new Date().getFullYear()} Core. All rights
              reserved.
            </p>
            <div className="flex items-center gap-7">
              <Link
                href="#privacy"
                className="text-[13px] text-text-secondary transition-colors hover:text-zinc-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="#terms"
                className="text-[13px] text-text-secondary transition-colors hover:text-zinc-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dotted wordmark, cropped by the footer's bottom edge */}
      <div
        aria-hidden="true"
        className="dot-text mx-auto -mb-12 max-w-6xl select-none px-6 text-center text-[clamp(120px,24vw,320px)] font-bold leading-[0.8] tracking-[-0.065em]"
      >
        Core
      </div>
    </footer>
  );
}
