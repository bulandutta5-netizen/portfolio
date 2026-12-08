"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Expand,
  Film,
  Image as ImageIcon,
  Loader2,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  VideoOff,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { PostLightboxModal } from "@/components/sections/PostLightboxModal";
import { VideoLightboxModal } from "@/components/sections/VideoLightboxModal";
import {
  SOCIAL_POSTS,
  VIDEO_EDITS,
  type SocialPostItem,
  type VideoEditItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

type GalleryFilter = "all" | "posts" | "videos";

interface VideoCardProps {
  video: VideoEditItem;
  isActiveInline: boolean;
  onToggleInlinePlay: (id: string) => void;
  onOpenModal: (video: VideoEditItem) => void;
}

function VerticalVideoCard({
  video,
  isActiveInline,
  onToggleInlinePlay,
  onOpenModal,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoError, setVideoError] = useState(false);

  // Pause inline video automatically when another card starts or a modal opens
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (!isActiveInline && !el.paused) {
      el.pause();
    }
  }, [isActiveInline]);

  const warmUpMetadata = () => {
    const el = videoRef.current;
    if (el && el.preload === "none") {
      el.preload = "metadata";
    }
  };

  const handlePlayPauseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || videoError) return;

    if (el.paused) {
      setIsBuffering(true);
      onToggleInlinePlay(video.id);
      el.play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
        });
    } else {
      el.pause();
      setIsPlaying(false);
      setIsBuffering(false);
    }
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleExpandClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (el && !el.paused) {
      el.pause();
      setIsPlaying(false);
    }
    onOpenModal(video);
  };

  return (
    <TiltCard
      maxTilt={5}
      disabled={isPlaying}
      className="group p-3"
      innerClassName="flex flex-col"
    >
      {/* Vertical 9:16 Video Frame */}
      <div
        onPointerEnter={warmUpMetadata}
        onTouchStart={warmUpMetadata}
        className="relative w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#08080A] aspect-[9/16]"
      >
        {videoError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
            <VideoOff className="h-6 w-6 text-amber-300" />
            <p className="text-xs font-medium text-amber-200 uppercase">
              Missing Video File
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
              preload="none"
              onClick={handlePlayPauseClick}
              onWaiting={() => setIsBuffering(true)}
              onCanPlay={() => setIsBuffering(false)}
              onPlaying={() => {
                setIsPlaying(true);
                setHasStarted(true);
                setIsBuffering(false);
              }}
              onPlay={() => {
                setIsPlaying(true);
                setHasStarted(true);
              }}
              onPause={() => {
                setIsPlaying(false);
                setIsBuffering(false);
              }}
              onEnded={() => {
                setIsPlaying(false);
                setIsBuffering(false);
                setProgress(0);
              }}
              onTimeUpdate={(e) => {
                const dur = e.currentTarget.duration;
                if (dur > 0) {
                  setProgress((e.currentTarget.currentTime / dur) * 100);
                }
              }}
              onError={() => setVideoError(true)}
              className="relative z-0 h-full w-full cursor-pointer object-cover"
            />

            {/* Crisp Custom Thumbnail Cover before first playback */}
            {!hasStarted && (
              <div
                onClick={handlePlayPauseClick}
                className="absolute inset-0 z-10 cursor-pointer overflow-hidden"
              >
                <PortfolioImage
                  src={video.thumbnailSrc}
                  alt={`${video.title} thumbnail`}
                  width={1080}
                  height={1920}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
              </div>
            )}

            {/* Top Overlay Pills (no backdrop-blur over live video for 0 GPU lag) */}
            <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 z-20 flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/15 bg-black/80 px-2.5 py-1 font-mono text-[10px] text-white">
                {video.index} · 9:16
              </span>
              <span className="rounded-full border border-white/15 bg-black/80 px-2.5 py-1 font-mono text-[10px] text-[#E4E4E7] tabular-nums">
                {video.duration}
              </span>
            </div>

            {/* Center Play/Pause Button (visible when paused, buffering, or hovered) */}
            <button
              type="button"
              onClick={handlePlayPauseClick}
              aria-label={
                isPlaying ? `Pause ${video.title}` : `Play ${video.title}`
              }
              className={cn(
                "absolute top-1/2 left-1/2 z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition-[opacity,transform,background-color,border-color] duration-200 hover:scale-105 hover:border-[#356BFF] hover:bg-[#356BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]",
                isPlaying && !isBuffering
                  ? "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                  : "opacity-100"
              )}
            >
              {isBuffering ? (
                <Loader2 className="h-5 w-5 animate-spin text-[#6F96FF]" />
              ) : isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </button>

            {/* Bottom Controls Overlay (no backdrop-blur over live video) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-2.5 pt-8">
              {/* Thin playback progress bar */}
              {hasStarted && (
                <div className="mb-2 h-1 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full bg-[#356BFF] transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="pointer-events-auto flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handlePlayPauseClick}
                  aria-label={isPlaying ? "Pause clip" : "Play clip"}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-3 text-xs font-medium text-white transition-colors hover:border-[#356BFF] hover:bg-[#356BFF]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  {hasStarted && (
                    <button
                      type="button"
                      onClick={handleMuteToggle}
                      aria-label={isMuted ? "Unmute clip" : "Mute clip"}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:border-white/35 hover:bg-black"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleExpandClick}
                    aria-label={`Open ${video.title} in lightbox`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:border-[#356BFF] hover:bg-[#356BFF]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card Metadata */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            {video.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#A0A0A0]"
              >
                {platform}
              </span>
            ))}
          </div>

          <h4 className="mt-3 font-display text-base font-semibold tracking-tight text-white">
            {video.title}
          </h4>

          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#A0A0A0]">
            {video.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="font-mono text-[10px] text-[#737373]">
            {video.sampleBadge}
          </span>
          <button
            type="button"
            onClick={handleExpandClick}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#6F96FF] transition-colors hover:text-white"
          >
            <span>Modal</span>
            <Expand className="h-3 w-3" />
          </button>
        </div>
      </div>
    </TiltCard>
  );
}

export function FeaturedWorkSection() {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selectedPostIndex, setSelectedPostIndex] = useState<number | null>(
    null
  );
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(
    null
  );
  const [activeInlineVideoId, setActiveInlineVideoId] = useState<string | null>(
    null
  );

  const selectedPost: SocialPostItem | null =
    selectedPostIndex !== null ? SOCIAL_POSTS[selectedPostIndex] : null;
  const selectedVideo: VideoEditItem | null =
    selectedVideoIndex !== null ? VIDEO_EDITS[selectedVideoIndex] : null;

  const showPosts = filter === "all" || filter === "posts";
  const showVideos = filter === "all" || filter === "videos";

  const handleOpenVideoModal = (video: VideoEditItem) => {
    setActiveInlineVideoId(null);
    const idx = VIDEO_EDITS.findIndex((v) => v.id === video.id);
    setSelectedVideoIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="03 · Featured Work"
            title="Self-Initiated Sample Portfolio."
            description="Real sample deliverables demonstrating how a single podcast recording or framework becomes platform-native carousels, social posts, and vertical video edits."
          />

          <div
            role="tablist"
            aria-label="Filter portfolio categories"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#111111] p-1.5 self-start lg:self-auto"
          >
            {(
              [
                { key: "all", label: "All Samples (8)" },
                { key: "posts", label: "Social Posts (4)" },
                { key: "videos", label: "Video Editing (4)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={cn(
                    "min-h-[40px] rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]",
                    active
                      ? "bg-[#356BFF] text-white shadow-[0_0_20px_-4px_rgba(53,107,255,0.7)]"
                      : "text-[#A0A0A0] hover:bg-white/[0.05] hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* CATEGORY A: SOCIAL MEDIA POSTS */}
        {showPosts && (
          <div id="social-posts" className="mt-16">
            <div className="mb-8 flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#356BFF]/35 bg-[#356BFF]/12 text-[#6F96FF]">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#356BFF] uppercase">
                    Category A · 04 Samples
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    Social Media Posts &amp; Carousel Design
                  </h3>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#A0A0A0]">
                <Sparkles className="h-3.5 w-3.5 text-[#356BFF]" />
                Click any post card to inspect full-resolution artwork
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {SOCIAL_POSTS.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard
                    maxTilt={5}
                    className="group p-4 sm:p-5"
                    innerClassName="flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedPostIndex(idx)}
                      aria-label={`Open full preview of ${post.title}`}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#356BFF]"
                    >
                      {/* Full-visibility Studio Frame so zero slide copy is cropped */}
                      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080A] p-3 aspect-[4/4.4] sm:p-4">
                        <div className="h-full w-full overflow-hidden rounded-lg">
                          <PortfolioImage
                            src={post.imageSrc}
                            alt={post.title}
                            width={post.width}
                            height={post.height}
                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </div>

                        {/* Top Floating Index & Sample Pill */}
                        <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2 sm:top-4 sm:right-4 sm:left-4">
                          <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[9px] text-white backdrop-blur-md sm:px-3 sm:text-[10px]">
                            POST {post.index}
                          </span>
                          <span className="truncate whitespace-nowrap rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[9px] text-[#A0A0A0] backdrop-blur-md sm:text-[10px]">
                            {post.sampleBadge}
                          </span>
                        </div>

                        {/* Hover Full-Size Pill */}
                        <div className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-[#356BFF]/50 bg-[#0D1326]/90 px-3.5 py-1.5 text-xs font-medium text-white opacity-90 shadow-lg backdrop-blur-md transition-[opacity,transform] duration-200 group-hover:opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:translate-y-0">
                          <Expand className="h-3.5 w-3.5 text-[#6F96FF]" />
                          <span>Full Preview</span>
                        </div>
                      </div>

                      {/* Card Text Details */}
                      <div className="mt-5 flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            {post.platforms.map((platform) => (
                              <span
                                key={platform}
                                className="rounded-md border border-[#356BFF]/30 bg-[#356BFF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#8FB0FF]"
                              >
                                {platform}
                              </span>
                            ))}
                            <span className="font-mono text-[10px] text-[#737373]">
                              {post.formatLabel}
                            </span>
                          </div>

                          <h4 className="mt-3 font-display text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#8FB0FF] sm:text-xl">
                            {post.title}
                          </h4>

                          <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0] text-pretty">
                            {post.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs text-[#737373]">
                          <span>{post.subtitle}</span>
                          <span className="shrink-0 whitespace-nowrap font-mono text-[#356BFF]">
                            Inspect →
                          </span>
                        </div>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORY B: VIDEO EDITING */}
        {showVideos && (
          <div id="videos" className={cn(showPosts ? "mt-24" : "mt-16")}>
            <div className="mb-8 flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#356BFF]/35 bg-[#356BFF]/12 text-[#6F96FF]">
                  <Film className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#356BFF] uppercase">
                    Category B · 04 Samples
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    Short-Form Video Editing (9:16 Reels &amp; Shorts)
                  </h3>
                </div>
              </div>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#A0A0A0]">
                <Play className="h-3.5 w-3.5 text-[#356BFF]" />
                Play directly in-card or expand into the video lightbox
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VIDEO_EDITS.map((video, idx) => (
                <motion.div
                  key={video.id}
                  initial={shouldReduceMotion ? false : { opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <VerticalVideoCard
                    video={video}
                    isActiveInline={activeInlineVideoId === video.id}
                    onToggleInlinePlay={(id) =>
                      setActiveInlineVideoId((prev) => (prev === id ? null : id))
                    }
                    onOpenModal={handleOpenVideoModal}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modals */}
      <PostLightboxModal
        post={selectedPost}
        currentIndex={selectedPostIndex ?? 0}
        totalCount={SOCIAL_POSTS.length}
        onClose={() => setSelectedPostIndex(null)}
        onPrev={() =>
          setSelectedPostIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + SOCIAL_POSTS.length) % SOCIAL_POSTS.length
          )
        }
        onNext={() =>
          setSelectedPostIndex((prev) =>
            prev === null ? 0 : (prev + 1) % SOCIAL_POSTS.length
          )
        }
      />

      <VideoLightboxModal
        video={selectedVideo}
        currentIndex={selectedVideoIndex ?? 0}
        totalCount={VIDEO_EDITS.length}
        onClose={() => setSelectedVideoIndex(null)}
        onPrev={() =>
          setSelectedVideoIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + VIDEO_EDITS.length) % VIDEO_EDITS.length
          )
        }
        onNext={() =>
          setSelectedVideoIndex((prev) =>
            prev === null ? 0 : (prev + 1) % VIDEO_EDITS.length
          )
        }
      />
    </section>
  );
}
