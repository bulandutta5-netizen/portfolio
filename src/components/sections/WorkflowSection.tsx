"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PenTool,
  ScanSearch,
  Send,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WORKFLOW_STEPS, type WorkflowStep } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const STEP_ICONS: Record<WorkflowStep["iconName"], typeof ScanSearch> = {
  scan: ScanSearch,
  sparkles: Sparkles,
  shuffle: Shuffle,
  penTool: PenTool,
  sliders: SlidersHorizontal,
  send: Send,
};

export function WorkflowSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="workflow"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0A0B] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-full max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#356BFF]/[0.06] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="04 · My Workflow"
            title="From One Idea To Multiple Assets."
            description="A repeatable six-stage process designed to turn raw long-form material into polished, platform-ready social content without losing your core message."
          />
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#111111] px-3.5 py-1.5 font-mono text-[11px] text-[#A0A0A0] md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#356BFF]" />
            <span>Step 0{activeStep + 1} / 06</span>
          </div>
        </div>

        {/* Desktop & Tablet Horizontal Connected Timeline */}
        <div className="relative mt-16 hidden lg:block">
          {/* Animated horizontal connecting track behind step nodes */}
          <div
            aria-hidden="true"
            className="absolute top-[38px] right-[8%] left-[8%] h-[2px] overflow-hidden rounded-full bg-white/[0.08]"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#356BFF] via-[#7AA0FF] to-[#356BFF]"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          <div className="grid grid-cols-6 gap-4">
            {WORKFLOW_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[item.iconName];
              const isActive = activeStep === idx;

              return (
                  <motion.div
                  key={item.step}
                  initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStep(idx)}
                    onFocus={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={cn(
                      "group relative flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left transition-[background-color,border-color,transform,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]",
                      isActive
                        ? "border-[#356BFF]/60 bg-[#13151D] shadow-[0_20px_50px_-15px_rgba(53,107,255,0.28)] -translate-y-1"
                        : "border-white/[0.08] bg-[#111111]/90 hover:border-white/20"
                    )}
                  >
                    {/* Subtle 3D Icon Capsule */}
                    <div
                      className={cn(
                        "relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_24px_-8px_rgba(0,0,0,0.8)] transition-colors duration-300",
                        isActive
                          ? "border-[#356BFF] bg-gradient-to-b from-[#356BFF] to-[#234ECA] text-white"
                          : "border-white/15 bg-gradient-to-b from-[#1E1E24] to-[#101014] text-[#D4D4D8] group-hover:border-[#356BFF]/50"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="mt-5 font-mono text-xs tracking-widest text-[#356BFF]">
                      {item.step} —
                    </span>

                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
                      {item.description}
                    </p>

                    <div className="mt-auto w-full pt-4">
                      <span className="inline-block rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-[#737373]">
                        {item.outputLabel}
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Connected Timeline */}
        <div className="relative mt-12 space-y-5 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-[#356BFF] via-[#356BFF]/40 to-white/10"
          />

          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[item.iconName];
            return (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0.92, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative flex items-start gap-4 pl-1"
              >
                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#356BFF]/50 bg-gradient-to-b from-[#1A2340] to-[#10121A] text-[#6F96FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1 rounded-2xl border border-white/[0.08] bg-[#111111] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-[#356BFF]">
                      {item.step} — {item.title}
                    </span>
                    <span className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#A0A0A0]">
                      {item.outputLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#A0A0A0]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
