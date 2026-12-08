"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  strength?: number;
}

/**
 * Magnetic CTA button or anchor with spring hover pull and tactile active scale.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  ariaLabel,
  type = "button",
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    "group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#356BFF]";

  const variantStyles = {
    primary:
      "bg-[#356BFF] text-white shadow-[0_0_28px_-4px_rgba(53,107,255,0.65)] hover:bg-[#4679FF] hover:shadow-[0_0_38px_-2px_rgba(53,107,255,0.8)]",
    secondary:
      "border border-white/15 bg-white/[0.04] text-white backdrop-blur-md hover:border-white/30 hover:bg-white/[0.08]",
    ghost:
      "border border-transparent bg-transparent text-[#A0A0A0] hover:bg-white/[0.05] hover:text-white",
  }[variant];

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: shouldReduceMotion ? 0 : springX, y: shouldReduceMotion ? 0 : springY }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className={cn(baseStyles, variantStyles, className)}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={cn(baseStyles, variantStyles, className)}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
