"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, X } from "lucide-react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { type SocialPostItem } from "@/data/portfolio";

interface PostLightboxModalProps {
  post: SocialPostItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function PostLightboxModal({
  post,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: PostLightboxModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!post) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [post, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {post && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-modal-title"
          tabIndex={-1}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 outline-none sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-xl"
          />

          {/* Modal Frame */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0E0E11] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] lg:flex-row"
          >
            {/* Top-right Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close post preview"
              className="absolute top-3.5 right-3.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-white/35 hover:bg-[#356BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Full-Size Image Canvas */}
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-auto bg-[#070709] p-4 sm:p-8 lg:min-h-[540px]">
              <div className="relative max-h-[78vh] w-full max-w-[560px] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0D] shadow-2xl">
                <PortfolioImage
                  src={post.imageSrc}
                  alt={post.title}
                  width={post.width}
                  height={post.height}
                  priority
                  className="max-h-[76vh] w-full object-contain"
                />
              </div>
            </div>

            {/* Right Editorial Context Panel */}
            <div className="flex w-full shrink-0 flex-col justify-between border-t border-white/10 bg-[#111114] p-6 lg:w-[370px] lg:border-t-0 lg:border-l lg:p-7">
              <div className="overflow-y-auto pr-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#356BFF]/35 bg-[#356BFF]/12 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#8FB0FF] uppercase">
                    {post.sampleBadge}
                  </span>
                  <span className="font-mono text-xs text-[#737373] tabular-nums">
                    {currentIndex + 1} / {totalCount}
                  </span>
                </div>

                <h3
                  id="post-modal-title"
                  className="mt-4 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {post.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#356BFF]">
                  {post.formatLabel}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                  {post.description}
                </p>

                {/* Platforms */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {post.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#E4E4E7]"
                    >
                      <Layers className="h-3 w-3 text-[#356BFF]" />
                      {platform}
                    </span>
                  ))}
                </div>

                {/* Source & Deliverable Breakdown */}
                <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                      Repurposing Angle
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">
                      {post.sourceConcept}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                      Craft &amp; Structure
                    </p>
                    <ul className="mt-2 space-y-2">
                      {post.deliverableNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#A0A0A0]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#356BFF]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer Prev/Next Navigation */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
