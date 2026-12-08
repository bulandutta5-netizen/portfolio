"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

/**
 * Subtle electric-blue pointer & touch-following ambient light across the viewport.
 */
export function CursorSpotlight() {
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const smoothX = useSpring(rawX, { stiffness: 200, damping: 28, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 200, damping: 28, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(53, 107, 255, 0.11), transparent 72%)`;

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      rawX.set(touch.clientX);
      rawY.set(touch.clientY);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
      style={{ background }}
    />
  );
}
