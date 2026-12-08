"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Film,
  Loader2,
  Pause,
  Play,
  VideoOff,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { type VideoEditItem } from "@/data/portfolio";

interface VideoLightboxModalProps {
  video: VideoEditItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function CinemaVideoFrame({ video }: { video: VideoEditItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.play().catch(() => {
      setIsBuffering(false);
    });
  }, []);

  const togglePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }, []);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    const el = videoRef.current;
    if (el) {
      el.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  return (
    <div className="relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_24px_70px_-12px_rgba(53,107,255,0.28)] aspect-[9/16]">
      {videoError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300">
            <VideoOff className="h-5 w-5" />
          </div>
          <p className="text-xs font-medium text-amber-200 uppercase">
            Missing Video Asset
          </p>
          <p className="font-mono text-[11px] text-[#A0A0A0] break-all">
            {video.videoSrc}
          </p>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            src={video.videoSrc}
            poster={video.thumbnailSrc}
            playsInline
            preload="auto"
            onClick={togglePlay}
            onWaiting={() => setIsBuffering(true)}
            onCanPlay={() => setIsBuffering(false)}
            onPlaying={() => {
              setIsPlaying(true);
              setIsBuffering(false);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onEnded={() => {
              setIsPlaying(false);
              setIsBuffering(false);
            }}
            onLoadedMetadata={(e) =>
              setDuration(e.currentTarget.duration || 0)
            }
            onTimeUpdate={(e) =>
              setCurrentTime(e.currentTarget.currentTime || 0)
            }
            onError={() => {
              setVideoError(true);
              setIsBuffering(false);
            }}
            className="h-full w-full cursor-pointer object-cover"
          />

          {isBuffering && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/75 text-[#6F96FF]">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
            </div>
          )}

          {/* Custom Bottom Video Scrubber & Controls */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3.5 pt-8 pb-3">
            <input
              type="range"
              aria-label="Seek video timeline"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="mb-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[#356BFF]"
            />

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>
                <span className="font-mono text-xs text-white/90 tabular-nums">
                  {formatTime(currentTime)} /{" "}
                  {duration > 0 ? formatTime(duration) : video.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function VideoLightboxModal({
  video,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: VideoLightboxModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!video) return;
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
  }, [video, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {video && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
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
            className="fixed inset-0 bg-black/88 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0E0E11] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] lg:flex-row"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video lightbox"
              className="absolute top-3.5 right-3.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-white/35 hover:bg-[#356BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left 9:16 Cinema Video Player */}
            <div className="flex flex-1 flex-col items-center justify-center bg-[#060608] p-4 sm:p-6">
              <CinemaVideoFrame key={video.id} video={video} />
            </div>

            {/* Right Metadata & Editorial Breakdown */}
            <div className="flex w-full shrink-0 flex-col justify-between border-t border-white/10 bg-[#111114] p-6 lg:w-[370px] lg:border-t-0 lg:border-l lg:p-7">
              <div className="overflow-y-auto pr-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#356BFF]/35 bg-[#356BFF]/12 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#8FB0FF] uppercase">
                    {video.sampleBadge}
                  </span>
                  <span className="font-mono text-xs text-[#737373] tabular-nums">
                    {currentIndex + 1} / {totalCount}
                  </span>
                </div>

                <h3
                  id="video-modal-title"
                  className="mt-4 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
                >
                  {video.title}
                </h3>

                <p className="mt-1 font-mono text-xs text-[#356BFF]">
                  {video.sourceShow} · {video.sourceSegment}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                  {video.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {video.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#E4E4E7]"
                    >
                      <Film className="h-3 w-3 text-[#356BFF]" />
                      {platform}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-5">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                      Editing Breakdown
                    </p>
                    <ul className="mt-2 space-y-2">
                      {video.editingHighlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#A0A0A0]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#356BFF]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#0B0B0D] p-3.5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                      Opening Hook Excerpt
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D4D4D8] italic">
                      &ldquo;{video.openingTranscript}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Footer */}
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
