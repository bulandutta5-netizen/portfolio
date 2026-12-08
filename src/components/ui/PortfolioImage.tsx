"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

/**
 * Resilient image component that renders an explicit missing-asset placeholder
 * identifying the missing file path if an asset cannot be loaded.
 */
export function PortfolioImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`Missing asset: ${src}`}
        className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-amber-400/35 bg-[#141418] p-6 text-center"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300">
          <ImageOff className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-amber-200">
            Missing Portfolio Image
          </p>
          <p className="font-mono text-xs text-[#A0A0A0] break-all">{src}</p>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setHasError(true)}
      className={cn("media-edge block h-full w-full object-cover", className)}
    />
  );
}
