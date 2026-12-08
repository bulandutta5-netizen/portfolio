"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  Film,
  Layers,
  Mic,
  PenLine,
  Search,
  Share2,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ABOUT_CAPABILITIES } from "@/data/portfolio";

const CAPABILITY_ICONS = [
  Sparkles,
  Search,
  PenLine,
  Layers,
  Film,
  Share2,
];

const REPURPOSING_OUTPUTS = [
  {
    icon: Film,
    title: "Vertical Video Cuts",
    detail: "YouTube Shorts & Instagram Reels with visual hooks and paced captions",
    format: "9:16 Video",
  },
  {
    icon: Layers,
    title: "Educational Carousels",
    detail: "Swipeable slide sequences distilling frameworks into visual clarity",
    format: "4:5 Deck",
  },
  {
    icon: FileText,
    title: "LinkedIn & Social Writing",
    detail: "Readable narrative posts preserving the speaker's voice and insight",
    format: "Text + Visual",
  },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              eyebrow="01 · About Bikranta"
              title="Turning Ideas Into Content That Travels."
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.04 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-[#A0A0A0] text-pretty sm:text-[1.0625rem]"
            >
              <p>
                Great long-form episodes, talks, and founder insights often reach
                only a fraction of the people who would benefit from them. I
                specialize in transforming existing long-form content into
                multiple platform-specific formats built for how audiences
                actually consume feeds today.
              </p>
              <p>
                Working from Kolkata, India with a focus on both Indian and
                international creators, I am actively building my craft through
                disciplined, self-initiated repurposing projects — combining
                editorial clarity, clean visual design, and structured pacing.
              </p>
            </motion.div>

            {/* Six core discipline chips */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.04 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {ABOUT_CAPABILITIES.map((cap, index) => {
                const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
                return (
                  <div
                    key={cap}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111111] px-4 py-3 transition-colors duration-200 hover:border-[#356BFF]/40"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#356BFF]/12 text-[#6F96FF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-[#E4E4E7]">
                      {cap}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right 3D Architectural Repurposing Matrix */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 lg:col-span-6"
          >
            <TiltCard maxTilt={5} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#356BFF]/40 bg-[#356BFF]/15 text-[#6F96FF]">
                    <Mic className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-[#356BFF] uppercase">
                      Repurposing System
                    </p>
                    <h3 className="font-display text-lg font-semibold text-white">
                      From One Core Recording
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#A0A0A0]">
                  Multi-Format
                </span>
              </div>

              {/* Input node */}
              <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0A0A0C] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#A0A0A0] uppercase">
                    Primary Input
                  </span>
                  <span className="font-mono text-[11px] text-[#356BFF]">
                    Analyze &amp; Extract
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white">
                  Podcast Interview, Founder Video, or Long-Form Essay
                </p>
              </div>

              {/* Vertical connector */}
              <div
                aria-hidden="true"
                className="mx-auto my-2 h-6 w-px bg-gradient-to-b from-[#356BFF] to-white/15"
              />

              {/* Output breakdown */}
              <div className="space-y-3">
                {REPURPOSING_OUTPUTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="group flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-4 transition-colors duration-200 hover:border-[#356BFF]/45"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141418] text-[#A0A0A0] transition-colors group-hover:border-[#356BFF]/50 group-hover:text-[#356BFF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white">
                            0{idx + 1}. {item.title}
                          </h4>
                          <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-[#A0A0A0]">
                            {item.format}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A0A0A0]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-[#A0A0A0]">
                <span>Consistent voice across every channel</span>
                <span className="font-mono text-[#356BFF]">Ready to post</span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
