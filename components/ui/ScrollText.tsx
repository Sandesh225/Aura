"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollTextProps {
  /** The heading text to display */
  text: string;
  /** Horizontal alignment */
  alignment: "left" | "right";
  /** Optional subtext below the heading */
  subtext?: string;
}

/**
 * Scroll-driven text overlay panel.
 * Fades in and slides up as its container enters viewport center,
 * then fades out and slides up as it leaves.
 */
export default function ScrollText({
  text,
  alignment,
  subtext,
}: ScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Opacity: 0 → 1 (at center) → 0
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0, 0, 1, 0, 0]);
  // Y translation: slide up through viewport
  const y = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [60, 60, 0, -60, -60]);

  const alignmentClasses =
    alignment === "left"
      ? "items-start text-left left-6 sm:left-12 lg:left-20"
      : "items-end text-right right-6 sm:right-12 lg:right-20";

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full pointer-events-none"
    >
      <div
        className={`sticky top-0 flex h-screen flex-col justify-center ${alignmentClasses} absolute`}
      >
        <motion.div style={{ opacity, y }} className="max-w-2xl">
          <h2
            className="font-medium leading-[0.95] tracking-tighter text-foreground"
            style={{ fontSize: "clamp(1.8rem, 4.5vw, 4.5rem)" }}
          >
            {text}
          </h2>
          {subtext && (
            <p
              className="mt-4 font-light text-muted"
              style={{ fontSize: "clamp(0.875rem, 1.2vw, 1.125rem)" }}
            >
              {subtext}
            </p>
          )}
          {/* Decorative accent line */}
          <div className="mt-6 h-px w-24 bg-linear-to-r from-accent/50 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
}
