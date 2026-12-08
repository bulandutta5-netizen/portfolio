"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#356BFF] shadow-[0_0_8px_#356BFF]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A0A0A0] text-pretty sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
