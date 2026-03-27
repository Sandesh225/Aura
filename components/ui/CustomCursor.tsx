"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Interactive selectors that trigger the hover-scale effect */
const HOVER_SELECTORS = "a, button, [role='button'], .cursor-hover";

/**
 * AURA Custom Cursor
 *
 * A small, highly responsive dot that tracks the mouse with spring physics.
 * Scales up into a ring when hovering interactive elements.
 * Uses `mix-blend-difference` to stay visible on any background.
 */
export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Raw mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring-smoothed position — tight stiffness for responsiveness
  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Spring for scale — softer for a satisfying expand/contract
  const rawScale = useMotionValue(1);
  const scale = useSpring(rawScale, { stiffness: 400, damping: 25, mass: 0.5 });

  useEffect(() => {
    // Only show custom cursor on pointer devices
    const hasPointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasPointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Offset by 6px to center the default 12px dot
      mouseX.set(e.clientX - 6);
      mouseY.set(e.clientY - 6);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Attach hover listeners to all interactive elements
    const attachListeners = () => {
      const targets = document.querySelectorAll<HTMLElement>(HOVER_SELECTORS);
      targets.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
      return targets;
    };

    let targets = attachListeners();

    // Re-attach on DOM changes (SPA navigation, dynamic content)
    const observer = new MutationObserver(() => {
      // Detach from old targets
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      targets = attachListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      observer.disconnect();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync hover state → scale motion value (scale up to 3.5x for a larger ring)
  useEffect(() => {
    rawScale.set(isHovering ? 3.5 : 1);
  }, [isHovering, rawScale]);

  // Don't render on touch devices
  if (!isVisible) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x, y, scale }}
      className={`
        fixed top-0 left-0 z-9999 pointer-events-none
        w-3 h-3 rounded-full
        transition-colors duration-300
        ${
          isHovering
            ? "bg-foreground/5 border border-foreground/30 backdrop-blur-sm shadow-[0_0_15px_rgba(123,97,255,0.2)]"
            : "bg-foreground shadow-[0_0_8px_rgba(255,255,255,0.3)] dark:shadow-[0_0_8px_rgba(0,0,0,0.5)]"
        }
      `}
    />
  );
}
