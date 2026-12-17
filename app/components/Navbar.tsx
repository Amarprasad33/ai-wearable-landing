"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { CoreLogo } from "../icons";
import { cn } from "./ui";

const navLinks = [
  { label: "Product", href: "/product" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

const linkClass =
  "inline-flex h-9 items-center rounded-lg px-3 text-sm text-[#b4b4b9] transition-colors duration-150 hover:bg-white/5 hover:text-white";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-4 rounded-[14px] border border-white/[0.08] bg-[rgba(17,17,19,0.8)] pl-4 pr-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-[14px]"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-1 items-center gap-2.5 text-white"
          aria-label="Core home"
          onClick={() => setOpen(false)}
        >
          <CoreLogo className="size-7" />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            Core
          </span>
        </Link>

        {/* Nav Links - hidden on mobile */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    linkClass,
                    active && "bg-white/[0.07] text-white",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-1 items-center justify-end gap-1.5">
          <Link
            href="#"
            className="hidden h-9 items-center whitespace-nowrap rounded-lg px-3 text-sm text-[#b4b4b9] transition-colors duration-150 hover:bg-white/5 hover:text-white md:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/preorder"
            onClick={() => setOpen(false)}
            className="inline-flex h-[38px] items-center whitespace-nowrap rounded-[9px] bg-[linear-gradient(180deg,#0171E5,#0160C8)] px-3.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(236,244,254,0.35),0_6px_18px_-8px_rgba(1,113,229,0.8)] transition-[transform,box-shadow] duration-200 hover:shadow-[inset_0_1px_0_rgba(236,244,254,0.45),0_8px_24px_-6px_rgba(1,113,229,0.95)] active:scale-[0.97]"
          >
            Claim your Core
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[10px] text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
              style={{ transformOrigin: "top right" }}
              className="absolute inset-x-0 top-[68px] rounded-[14px] border border-white/[0.08] bg-[#111113] p-2 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.85)] md:hidden"
            >
              <ul className="flex flex-col">
                {[...navLinks, { label: "Sign in", href: "#" }].map((link) => {
                  const active = pathname === link.href;
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex h-11 items-center rounded-lg px-3 text-[15px] text-[#b4b4b9] transition-colors hover:bg-white/5 hover:text-white",
                          active && "bg-white/[0.07] text-white",
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
