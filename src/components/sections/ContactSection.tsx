"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.assign(SITE_CONFIG.mailtoHref);
    }
  };

  const handlePlaceholderSocial = async (label: string) => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setSocialNotice(
        `${label} link is ready to configure in src/data/portfolio.ts — email (${SITE_CONFIG.email}) copied for direct contact.`
      );
    } catch {
      setSocialNotice(
        `${label} link is ready to configure in src/data/portfolio.ts. Reach out directly at ${SITE_CONFIG.email}.`
      );
    }
    setTimeout(() => setSocialNotice(null), 4500);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#09090B] py-24 sm:py-32"
    >
      {/* Dramatic radial glow behind final CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-full max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#356BFF]/14 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 text-center sm:p-12 lg:p-16"
        >
          {/* Top hairline highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-1/4 left-1/4 h-px bg-gradient-to-r from-transparent via-[#356BFF] to-transparent"
          />

          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#A0A0A0] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#356BFF]" />
            <span>{SITE_CONFIG.availability}</span>
          </div>

          <h2 className="mx-auto mt-7 max-w-3xl font-display text-3xl font-semibold tracking-[-0.04em] text-white uppercase text-balance sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            LET&apos;S MAKE YOUR CONTENT{" "}
            <span className="bg-gradient-to-r from-[#356BFF] to-[#8FB0FF] bg-clip-text text-transparent">
              WORK HARDER.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A0A0A0] text-pretty sm:text-lg">
            Have valuable content but need more ways to share it? Let&apos;s
            create something meaningful.
          </p>

          {/* Primary Mailto CTA + Copy Utility */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton
              href={SITE_CONFIG.mailtoHref}
              variant="primary"
              className="px-8 py-4 text-sm font-semibold tracking-wider uppercase"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-3 text-xs text-[#E4E4E7] transition-colors hover:border-[#356BFF]/50 hover:bg-white/[0.08] sm:gap-2.5 sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#356BFF]" />
              <span className="break-all">{SITE_CONFIG.email}</span>
              <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-[#A0A0A0]">
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Editable Social Link Placeholders */}
          <div className="mt-10 border-t border-white/[0.08] pt-7">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#737373] uppercase">
              Connect &amp; Social Profiles (Editable Placeholders)
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {SOCIAL_LINKS.map((item) =>
                item.url ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/12 bg-[#111114] px-5 py-2 text-xs font-medium text-white transition-colors hover:border-[#356BFF]/60 hover:bg-[#356BFF]/15"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePlaceholderSocial(item.label)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-dashed border-white/15 bg-[#111114]/70 px-4 py-2 text-xs text-[#A0A0A0] transition-colors hover:border-[#356BFF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
                  >
                    <span>{item.label}</span>
                    <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#737373]">
                      {item.handle}
                    </span>
                  </button>
                )
              )}
            </div>

            {socialNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mx-auto mt-4 max-w-lg rounded-xl border border-[#356BFF]/35 bg-[#356BFF]/10 px-4 py-2.5 text-xs text-[#BFD2FF]"
              >
                {socialNotice}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
