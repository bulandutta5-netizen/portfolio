"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Hero3DStage } from "@/components/sections/Hero3DStage";
import { SITE_CONFIG } from "@/data/portfolio";

const AmbientSceneCanvas = dynamic(
  () =>
    import("@/components/ui/AmbientSceneCanvas").then(
      (mod) => mod.AmbientSceneCanvas
    ),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24 lg:pb-20"
    >
      {/* Subtle 3D Three.js depth particles & orbital planes */}
      <AmbientSceneCanvas />

      {/* Subtle architectural grid & top radial vignette */}
      <div
        aria-hidden="true"
        className="studio-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[420px] w-full max-w-[520px] rounded-full bg-[#356BFF]/10 blur-[140px]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Copy (immediately visible on first paint) */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="glass-pill inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl px-3.5 py-2 sm:rounded-full sm:py-1.5">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="h-2 w-2 rounded-full bg-[#356BFF] shadow-[0_0_10px_#356BFF]" />
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-white uppercase">
                    {SITE_CONFIG.name}
                  </span>
                </span>
                <span className="hidden text-white/25 sm:inline">/</span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#A0A0A0] uppercase sm:text-[11px]">
                  {SITE_CONFIG.title}
                </span>
              </div>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white uppercase text-balance sm:text-5xl lg:text-[3.65rem] lg:leading-[1.03] xl:text-[4.15rem]">
              ONE PIECE OF CONTENT.
              <span className="mt-1 block bg-gradient-to-r from-[#356BFF] via-[#6F96FF] to-white bg-clip-text text-transparent">
                MULTIPLE POSSIBILITIES.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] text-pretty sm:text-lg">
              I transform long-form content into engaging social media
              experiences that help creators, founders and businesses reach more
              people.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton href="#work" variant="primary">
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="secondary">
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>

            {/* Grounded Metadata Footer Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#A0A0A0]">
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#356BFF]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#356BFF]" />
                <span>Reels · Shorts · Carousels · LinkedIn</span>
              </div>
            </div>
          </div>

          {/* Right 3D Repurposing Showcase */}
          <div className="min-w-0 lg:col-span-6">
            <Hero3DStage />
          </div>
        </div>
      </div>
    </section>
  );
}
