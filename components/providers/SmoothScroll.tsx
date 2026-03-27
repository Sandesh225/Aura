"use client";

import { type ReactNode } from "react";
import { ReactLenis } from "@studio-freight/react-lenis";

interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Global smooth scroll provider using Lenis.
 * Wraps the entire application to enable buttery-smooth
 * inertia scrolling with configurable physics.
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.05,
        wheelMultiplier: 1,
        smoothWheel: true,
      }}
    >
      {/* Cast needed: Lenis bundles older @types/react incompatible with React 19's ReactNode */}
      {children as unknown as JSX.Element}
    </ReactLenis>
  );
}
