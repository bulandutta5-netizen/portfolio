"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#workflow" },
  { label: "Why Me", href: "#why-me" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#080808]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#111111] font-display text-sm font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200 group-hover:border-[#356BFF]/60 group-hover:bg-[#356BFF]/15">
            {SITE_CONFIG.monogram}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-wider text-[#A0A0A0] uppercase">
              Kolkata · Remote
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#111111]/75 px-2 py-1.5 backdrop-blur-md md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#A0A0A0] transition-colors duration-200 hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#356BFF]/45 bg-[#356BFF]/15 px-4 py-2 text-xs font-medium text-white transition-[background-color,border-color,box-shadow,transform] duration-200 hover:border-[#356BFF] hover:bg-[#356BFF] hover:shadow-[0_0_24px_-4px_rgba(53,107,255,0.7)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#111111] text-white transition-colors hover:border-white/25 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-white/10 bg-[#0A0A0C]/95 px-4 pt-2 pb-6 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A]" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href={SITE_CONFIG.mailtoHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#356BFF] px-5 py-3 text-sm font-medium text-white shadow-[0_0_24px_-4px_rgba(53,107,255,0.6)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
