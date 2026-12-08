"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Film, Layers, Mic, Play, Sparkles } from "lucide-react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

/**
 * Spatial 3D Hero Stage visually explaining "One Piece of Content -> Multiple Possibilities"
 * using Bikranta's actual self-initiated podcast repurposing samples.
 */
export function Hero3DStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const cardBackX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const cardBackY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const cardLeftX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const cardLeftY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const cardRightX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const cardRightY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !stageRef.current)
      return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1400px" }}
      className="relative mx-auto w-full max-w-[580px] select-none"
    >
      {/* Volumetric electric-blue ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#356BFF]/22 blur-[110px]"
      />

      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : stageRotateX,
          rotateY: shouldReduceMotion ? 0 : stageRotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative min-h-[470px] w-full sm:min-h-[560px] lg:min-h-[590px]"
      >
        {/* LAYER 1: Master Long-Form Source Card (Top Center-Back) */}
        <motion.div
          style={{
            x: shouldReduceMotion ? 0 : cardBackX,
            y: shouldReduceMotion ? 0 : cardBackY,
            transform: "translateZ(20px)",
          }}
          className="glass-panel relative z-10 mx-auto w-[94%] max-w-[400px] rounded-2xl p-4 sm:mx-0 sm:ml-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#356BFF]/40 bg-[#356BFF]/15 text-[#6F96FF]">
                <Mic className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#356BFF] uppercase">
                  Source Input · 01
                </p>
                <p className="text-xs font-medium text-white">
                  Long-Form Podcast Episode
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#A0A0A0] tabular-nums">
              69:52 min
            </span>
          </div>

          {/* Minimal waveform extraction visualization */}
          <div className="mt-3.5 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0A0A0D] px-3 py-2.5">
            <div className="flex h-7 flex-1 items-end gap-[3px]">
              {[
                35, 60, 48, 88, 95, 52, 74, 42, 92, 66, 38, 84, 70, 45, 78, 56,
                40, 64, 86, 48,
              ].map((heightPct, idx) => {
                const isActiveSegment = idx >= 3 && idx <= 11;
                return (
                  <span
                    key={idx}
                    style={{ height: `${heightPct}%` }}
                    className={`w-1 rounded-full transition-colors ${
                      isActiveSegment
                        ? "bg-[#356BFF] shadow-[0_0_8px_rgba(53,107,255,0.6)]"
                        : "bg-white/20"
                    }`}
                  />
                );
              })}
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[#D4D4D8] tabular-nums">
              47:50–48:49
            </span>
          </div>

          {/* Repurposing distribution beams */}
          <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-[#A0A0A0]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#356BFF]" />
              Extracted into multi-platform formats
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[#356BFF]">
              1 → 4+
            </span>
          </div>
        </motion.div>

        {/* LAYER 2: Left Foreground — 3D Stacked Carousel Mockup */}
        <motion.a
          href="#work"
          aria-label="Inspect Carousel Sample: How to Go From $0 to $1M in 6 Months"
          style={{
            x: shouldReduceMotion ? 0 : cardLeftX,
            y: shouldReduceMotion ? 0 : cardLeftY,
            transform: "translateZ(65px) rotateY(8deg) rotateZ(-2deg)",
          }}
          animate={
            shouldReduceMotion ? undefined : { y: [0, -6, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="group glass-panel absolute top-[176px] left-1 z-20 block w-[50%] max-w-[232px] rounded-2xl p-2.5 transition-[border-color,box-shadow] duration-300 hover:border-[#356BFF]/60 hover:shadow-[0_28px_60px_-15px_rgba(53,107,255,0.38)] sm:top-[182px] sm:left-0 sm:max-w-[248px]"
        >
          {/* Depth slide peeking behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 -z-10 h-full w-full rounded-2xl border border-white/[0.08] bg-[#141418]/90"
          />

          <div className="mb-2 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-white/80 uppercase">
              <Layers className="h-3 w-3 text-[#356BFF]" />
              Carousel · 8
            </span>
            <span className="rounded bg-[#356BFF]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#8FB0FF]">
              IG / LI
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0D] aspect-[4/5]">
            <PortfolioImage
              src="/portfolio/posts/post-02-zero-to-1m-hook.jpg"
              alt="How to Go From $0 to $1M in 6 Months Carousel Slide"
              width={818}
              height={1024}
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </motion.a>

        {/* LAYER 3: Right Foreground — 3D Vertical 9:16 Video Panel */}
        <motion.a
          href="#videos"
          aria-label="Inspect Vertical Video Sample: $0 to $1 Million in 6 Months"
          style={{
            x: shouldReduceMotion ? 0 : cardRightX,
            y: shouldReduceMotion ? 0 : cardRightY,
            transform: "translateZ(95px) rotateY(-10deg) rotateZ(2deg)",
          }}
          animate={
            shouldReduceMotion ? undefined : { y: [0, 7, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="group glass-panel absolute top-[168px] right-1 z-30 block w-[47%] max-w-[214px] rounded-2xl p-2.5 transition-[border-color,box-shadow] duration-300 hover:border-[#356BFF]/60 hover:shadow-[0_30px_70px_-15px_rgba(53,107,255,0.45)] sm:top-[168px] sm:right-2 sm:max-w-[234px]"
        >
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-white/85 uppercase">
              <Film className="h-3 w-3 text-[#356BFF]" />
              9:16 Short
            </span>
            <span className="font-mono text-[10px] text-[#A0A0A0] tabular-nums">
              0:58
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0D] aspect-[9/16]">
            <PortfolioImage
              src="/portfolio/thumbnails/short-02-thumb.jpg"
              alt="Vertical short video edit: $0 to $1 Million in 6 Months"
              width={1080}
              height={1920}
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

            {/* Play pill overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#356BFF] group-hover:bg-[#356BFF]">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </div>

            <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between text-[10px] text-white/90">
              <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono backdrop-blur-sm">
                Reels / Shorts
              </span>
              <span className="h-2 w-2 rounded-full bg-[#356BFF] shadow-[0_0_8px_#356BFF]" />
            </div>
          </div>
        </motion.a>

        {/* LAYER 4: Bottom Left Floating Productivity Grid Micro-Card */}
        <motion.a
          href="#work"
          aria-label="Inspect Carousel System: 5 Daily Habits"
          style={{ transform: "translateZ(115px)" }}
          className="glass-pill absolute bottom-2 left-4 z-30 hidden items-center gap-3 rounded-2xl p-2.5 pr-4 transition-colors duration-200 hover:border-[#356BFF]/50 sm:flex"
        >
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10">
            <PortfolioImage
              src="/portfolio/posts/post-01-daily-habits-carousel.jpg"
              alt="5 Daily Habits 8-slide carousel preview"
              width={1024}
              height={1024}
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-white">
              8-Slide Editorial Grid
            </p>
            <p className="font-mono text-[10px] text-[#A0A0A0]">
              Sample Portfolio · Self-Initiated
            </p>
          </div>
        </motion.a>
      </motion.div>
    </div>
  );
}
