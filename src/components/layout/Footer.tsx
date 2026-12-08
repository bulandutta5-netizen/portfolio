"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

export function Footer() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handlePlaceholderClick = async (id: string) => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2400);
    } catch {
      window.location.assign(SITE_CONFIG.mailtoHref);
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#080808] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#111111] font-display text-xs font-bold text-white">
                {SITE_CONFIG.monogram}
              </span>
              <span className="font-display text-base font-semibold text-white">
                {SITE_CONFIG.name}
              </span>
              <span className="text-xs text-[#6E6E73]">·</span>
              <span className="text-xs text-[#A0A0A0]">
                {SITE_CONFIG.title}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#A0A0A0]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#356BFF]" />
                {SITE_CONFIG.location}
              </span>
              <a
                href={SITE_CONFIG.mailtoHref}
                className="inline-flex min-h-[32px] items-center gap-1.5 text-[#D4D4D8] transition-colors hover:text-[#356BFF]"
              >
                <Mail className="h-3.5 w-3.5 text-[#356BFF]" />
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_LINKS.map((item) =>
              item.url ? (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#356BFF]/50 hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePlaceholderClick(item.id)}
                  title={`${item.label} placeholder — update URL in src/data/portfolio.ts. Click to copy email.`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-dashed border-white/15 bg-[#111111]/70 px-3.5 py-2 text-xs text-[#A0A0A0] transition-colors hover:border-[#356BFF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Email copied</span>
                    </>
                  ) : (
                    <>
                      <span>{item.label}</span>
                      <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-[#737373]">
                        Soon
                      </span>
                    </>
                  )}
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE_CONFIG.name}. Portfolio showcases
            self-initiated sample projects.
          </p>
          <p className="font-mono text-[11px]">
            Built with structured repurposing &amp; editorial craft.
          </p>
        </div>
      </div>
    </footer>
  );
}
