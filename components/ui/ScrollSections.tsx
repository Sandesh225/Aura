"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Individual section configuration */
interface SectionConfig {
  text: string;
  subtext?: string;
  alignment: "left" | "right" | "center";
}

/** All scrollytelling section definitions */
const SECTIONS: (SectionConfig | null)[] = [
  // Section 1 (0vh): Empty — hero text from page.tsx shows here
  null,
  // Section 2 (100vh): Object moves right, text on left
  {
    text: "A NEW DIMENSION\nOF INTERACTION.",
    subtext: "Seamless digital experiences that respond to your every move.",
    alignment: "left",
  },
  // Section 3 (200vh): Object moves left, text on right
  {
    text: "FLUID. REACTIVE.\nINTUITIVE.",
    subtext: "Built on the principles of natural motion and spatial awareness.",
    alignment: "right",
  },
  // Section 4 (300vh): Object scales up, centered text
  {
    text: "ENTER THE\nECOSYSTEM.",
    subtext: "Your identity, amplified across every dimension.",
    alignment: "center",
  },
];

/**
 * Single scroll-driven text panel.
 * Fades in and slides up as it enters viewport center.
 */
function ScrollPanel({ section }: { section: SectionConfig }) {
  const panelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });

  // Opacity: invisible → visible at center → invisible
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.45, 0.55, 0.75, 1],
    [0, 0, 1, 1, 0, 0]
  );
  // Y: slide up gently
  const y = useTransform(
    scrollYProgress,
    [0, 0.25, 0.45, 0.55, 0.75, 1],
    [80, 80, 0, 0, -80, -80]
  );

  const alignmentClasses = {
    left: "items-start text-left px-6 sm:px-12 lg:px-20",
    right: "items-end text-right px-6 sm:px-12 lg:px-20",
    center: "items-center text-center px-6",
  }[section.alignment];

  return (
    <div
      ref={panelRef}
      className="relative h-screen w-full pointer-events-none"
    >
      <div
        className={`flex h-full w-full flex-col justify-center ${alignmentClasses}`}
      >
        <motion.div style={{ opacity, y }} className="max-w-3xl">
          <h2
            className="font-medium leading-[0.95] tracking-tighter text-foreground whitespace-pre-line"
            style={{ fontSize: "clamp(1.8rem, 5vw, 5rem)" }}
          >
            {section.text}
          </h2>
          {section.subtext && (
            <p
              className="mt-4 max-w-lg font-light text-muted"
              style={{ fontSize: "clamp(0.875rem, 1.2vw, 1.125rem)" }}
            >
              {section.subtext}
            </p>
          )}
          {/* Decorative accent line */}
          <div
            className={`mt-6 h-px w-24 bg-linear-to-r from-accent/50 to-transparent ${
              section.alignment === "right" ? "ml-auto" : ""
            } ${section.alignment === "center" ? "mx-auto" : ""}`}
          />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Scrollytelling overlay system.
 * Renders 4 viewport-height panels (1 empty + 3 text) layered
 * on top of the pinned 3D canvas with pointer-events-none.
 */
export default function ScrollSections() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {SECTIONS.map((section, i) =>
        section ? (
          <ScrollPanel key={i} section={section} />
        ) : (
          // Empty hero spacer
          <div key={i} className="h-screen" />
        )
      )}
    </div>
  );
}
