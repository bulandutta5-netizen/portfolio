"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Eye,
  Feather,
  Globe,
  LayoutGrid,
  Repeat,
  Target,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { WHY_WORK_WITH_ME, type StrengthItem } from "@/data/portfolio";

const STRENGTH_ICONS: Record<StrengthItem["iconName"], typeof Target> = {
  target: Target,
  feather: Feather,
  eye: Eye,
  layout: LayoutGrid,
  repeat: Repeat,
  globe: Globe,
};

export function WhyWorkSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-me"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="05 · Why Work With Me"
            title="Focused Execution, Honest Craft."
            description="Every asset is built with care, clarity, and respect for your original voice — focused on strong fundamentals rather than inflated promises."
          />
          <p className="max-w-xs text-xs leading-relaxed text-[#737373]">
            Early-stage specialist building with dedication, clear communication,
            and structured creative systems.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_WORK_WITH_ME.map((item, idx) => {
            const Icon = STRENGTH_ICONS[item.iconName];
            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard maxTilt={5} className="group p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#17171B] text-[#6F96FF] transition-colors duration-200 group-hover:border-[#356BFF]/50 group-hover:bg-[#356BFF]/15 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-[#737373]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0] text-pretty">
                    {item.description}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
