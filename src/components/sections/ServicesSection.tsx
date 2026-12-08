"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Film, Layers, MessageSquareText } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { SERVICES, type ServiceItem } from "@/data/portfolio";

const SERVICE_ICONS: Record<ServiceItem["iconName"], typeof MessageSquareText> = {
  linkedin: MessageSquareText,
  layers: Layers,
  film: Film,
  compass: Compass,
};

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0B] py-24 sm:py-32"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-full max-w-[720px] -translate-x-1/2 rounded-full bg-[#356BFF]/[0.06] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="02 · Services"
            title="Platform-Native Formats Built From One Core Source."
            description="Every deliverable is structured for clarity, retention, and visual polish across the feeds where your audience spends time."
          />
          <p className="font-mono text-xs text-[#737373] md:pb-2">
            04 CORE DELIVERABLE PILLARS
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.div
                key={service.number}
                initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard className="group p-6 sm:p-8" maxTilt={6}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-gradient-to-b from-[#1B1B20] to-[#0F0F12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-300 group-hover:border-[#356BFF]/60 group-hover:bg-[#356BFF]/15 group-hover:text-[#6F96FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs tracking-widest text-[#356BFF]">
                          {service.number} —
                        </span>
                        <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <span className="hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-wider text-[#A0A0A0] uppercase sm:inline-block">
                      {service.tagline}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#A0A0A0] text-pretty sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#D4D4D8]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#356BFF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
