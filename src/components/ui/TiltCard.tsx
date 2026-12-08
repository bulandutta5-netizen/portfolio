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
}

/**
 * Interactive 3D perspective card with spring-damped tilt and cursor-tracked specular highlight.
 */
export function TiltCard({
  children,
  className,
  innerClassName,
  maxTilt = 7,
  glowColor = "rgba(53, 107, 255, 0.18)",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const springX = useSpring(rotateX, { stiffness: 240, damping: 24 });
  const springY = useSpring(rotateY, { stiffness: 240, damping: 24 });

  const sheen = useMotionTemplate`radial-gradient(380px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set(px * 100);
    mouseY.set(py * 100);

    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: shouldReduceMotion ? 0 : springX,
          rotateY: shouldReduceMotion ? 0 : springY,
        }}
        className={cn(
          "relative h-full rounded-2xl border border-white/[0.08] bg-[#111111] transition-[border-color,box-shadow] duration-300 ease-out hover:border-white/[0.18] hover:shadow-[0_24px_60px_-20px_rgba(53,107,255,0.22)]",
          className
        )}
      >
        {/* Specular mouse sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            background: sheen,
            opacity: hovered && !shouldReduceMotion ? 1 : 0,
          }}
        />
        <div className={cn("relative z-10 h-full", innerClassName)}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
