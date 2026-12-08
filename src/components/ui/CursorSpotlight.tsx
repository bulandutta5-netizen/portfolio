"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

/**
 * Subtle electric-blue mouse-following light layer across the viewport.
 * Uses GPU motion values so mouse movement never triggers React re-renders.
 */
export function CursorSpotlight() {
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(53, 107, 255, 0.095), transparent 72%)`;

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden md:block"
      style={{ background }}
    />
  );
}
