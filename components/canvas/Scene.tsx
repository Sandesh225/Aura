"use client";

import { type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useTheme } from "next-themes";
import GlassShape from "./GlassShape";

interface SceneProps {
  /** Ref to the scroll container for GSAP ScrollTrigger */
  scrollContainerRef: RefObject<HTMLDivElement | null>;
}

/**
 * AURA 3D Scene Wrapper.
 * Transparent canvas with environment reflections, accent lighting,
 * and a floating glass shape driven by scroll.
 * Reacts to light/dark theme changes.
 */
export default function Scene({ scrollContainerRef }: SceneProps) {
  const { resolvedTheme } = useTheme();
  // Prevent hydration flash: default to dark if unresolved
  const isDark = resolvedTheme !== "light";

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
      className="pointer-events-auto"
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Environment: city for dark drama, studio for soft light */}
      <Environment preset={isDark ? "city" : "studio"} />

      {/* Edge-accent lights — softer in light mode */}
      <spotLight
        position={[5, 5, 5]}
        intensity={isDark ? 2 : 1.2}
        color="#ffffff"
      />
      <spotLight
        position={[-5, -5, -5]}
        intensity={isDark ? 1.5 : 0.8}
        color={isDark ? "#7B61FF" : "#5D3FD3"}
      />

      {/* Floating wrapper adds secondary organic drift */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <GlassShape scrollContainerRef={scrollContainerRef} />
      </Float>
    </Canvas>
  );
}
