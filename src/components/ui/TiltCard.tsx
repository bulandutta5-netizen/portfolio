"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  glowColor?: string;
  disabled?: boolean;
}

/**
 * Interactive 3D perspective card supporting both desktop hover and mobile touch drag.
 */
export function TiltCard({
  children,
  className,
  innerClassName,
  maxTilt = 7,
  glowColor = "rgba(53, 107, 255, 0.18)",
  disabled = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() || disabled;
  const [active, setActive] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 240, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 240, damping: 24 });

  const sheen = useMotionTemplate`radial-gradient(380px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 68%)`;

  const applyTiltFromClientCoords = (
    clientX: number,
    clientY: number,
    multiplier = 1
  ) => {
    if (shouldReduceMotion) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

    mouseX.set(px * 100);
    mouseY.set(py * 100);

    rotateX.set((0.5 - py) * maxTilt * 2 * multiplier);
    rotateY.set((px - 0.5) * maxTilt * 2 * multiplier);
  };

  const resetTilt = () => {
    setActive(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full min-w-0">
      <motion.div
        ref={cardRef}
        onPointerEnter={(e) => {
          setActive(true);
          applyTiltFromClientCoords(
            e.clientX,
            e.clientY,
            e.pointerType === "touch" ? 1.4 : 1
          );
        }}
        onPointerDown={(e) => {
          setActive(true);
          applyTiltFromClientCoords(
            e.clientX,
            e.clientY,
            e.pointerType === "touch" ? 1.4 : 1
          );
        }}
        onPointerMove={(e) => {
          setActive(true);
          applyTiltFromClientCoords(
            e.clientX,
            e.clientY,
            e.pointerType === "touch" ? 1.4 : 1
          );
        }}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onPointerLeave={resetTilt}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (!touch) return;
          setActive(true);
          applyTiltFromClientCoords(touch.clientX, touch.clientY, 1.4);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (!touch) return;
          setActive(true);
          applyTiltFromClientCoords(touch.clientX, touch.clientY, 1.4);
        }}
        onTouchEnd={resetTilt}
        onTouchCancel={resetTilt}
        style={{
          rotateX: shouldReduceMotion ? 0 : springX,
          rotateY: shouldReduceMotion ? 0 : springY,
          touchAction: "pan-y",
        }}
        className={cn(
          "relative h-full rounded-2xl border border-white/[0.08] bg-[#111111] transition-[border-color,box-shadow] duration-300 ease-out hover:border-white/[0.18] hover:shadow-[0_24px_60px_-20px_rgba(53,107,255,0.22)]",
          className
        )}
      >
        {/* Specular cursor & finger sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            background: sheen,
            opacity: active && !shouldReduceMotion ? 1 : 0,
          }}
        />
        <div className={cn("relative z-10 h-full", innerClassName)}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
