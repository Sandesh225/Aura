"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

/** Theme-specific material targets */
const DARK_COLOR = new THREE.Color("#8B5CF6");
const LIGHT_COLOR = new THREE.Color("#4A90E2");

interface GlassShapeProps {
  /** Ref to the 400vh scroll container for ScrollTrigger binding */
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Scroll-driven Glass TorusKnot.
 *
 * Architecture:
 * - Outer <group> ref: animated by GSAP (position, scale)
 * - Inner <mesh> ref: animated by useFrame (ambient rotation + mouse tracking)
 * - Material ref: animated by GSAP (opacity/transmission for Phase 3 fade)
 *   and useFrame (theme-reactive color lerp)
 *
 * This separation prevents GSAP and R3F useFrame from fighting
 * over the same transform values.
 */
export default function GlassShape({ scrollContainerRef }: GlassShapeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  // Decoupled base rotation prevents the "tornado" exponential feedback loop
  const baseRotation = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const { resolvedTheme } = useTheme();
  // Prevent hydration flash: default to dark if unresolved
  const isDark = resolvedTheme !== "light";

  // Track mobile breakpoint
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Material config
  const materialProps = useMemo(
    () => ({
      transmission: 1,
      roughness: 0.2,
      thickness: 1.5,
      ior: 1.5,
      envMapIntensity: 1.5,
      color: DARK_COLOR.clone(),
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 1,
    }),
    []
  );

  // GSAP ScrollTrigger timeline — scroll-driven 3D phases
  useEffect(() => {
    if (!scrollContainerRef.current || !groupRef.current || !materialRef.current)
      return;

    const group = groupRef.current;
    const material = materialRef.current;
    const xMove = isMobile ? 0 : 2.5;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // Phase 1 (0% → 33%): Scale down, move right
    tl.to(
      group.position,
      { x: xMove, y: 0, z: 0, duration: 1 },
      0
    );
    tl.to(
      group.scale,
      { x: 0.8, y: 0.8, z: 0.8, duration: 1 },
      0
    );
    tl.to(
      group.rotation,
      { y: Math.PI * 0.25, duration: 1 },
      0
    );

    // Phase 2 (33% → 66%): Rotate sharply, move left
    tl.to(
      group.position,
      { x: -xMove, y: 0, z: 0, duration: 1 },
      1
    );
    tl.to(
      group.scale,
      { x: 1, y: 1, z: 1, duration: 1 },
      1
    );
    tl.to(
      group.rotation,
      { y: Math.PI * 1.25, z: Math.PI * 0.25, duration: 1 },
      1
    );

    // Phase 3 (66% → 100%): Scale up massively, fade out
    tl.to(
      group.position,
      { x: 0, y: 0, z: 0, duration: 1 },
      2
    );
    tl.to(
      group.scale,
      { x: 5, y: 5, z: 5, duration: 1 },
      2
    );
    tl.to(
      group.rotation,
      { y: Math.PI * 2, z: 0, duration: 1 },
      2
    );
    tl.to(
      material,
      { opacity: 0, transmission: 0, duration: 1 },
      2
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [scrollContainerRef, isMobile]);

  // Ambient rotation + mouse tracking + theme-reactive color lerp
  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) return;

    // 1. Increment base ambient rotation independently
    baseRotation.current.x += delta * 0.1;
    baseRotation.current.y += delta * 0.15;

    // 2. Calculate mouse offset targets
    const targetX = state.pointer.y * 0.3;
    const targetY = state.pointer.x * 0.5;

    // 3. Lerp actual rotation toward (base + offset)
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      baseRotation.current.x + targetX,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      baseRotation.current.y + targetY,
      0.05
    );

    // 4. Theme-reactive color lerp (smooth transition, not instant snap)
    const targetColor = isDark ? DARK_COLOR : LIGHT_COLOR;
    materialRef.current.color.lerp(targetColor, 0.03);

    // 5. Adjust roughness per theme
    const targetRoughness = isDark ? 0.2 : 0.35;
    materialRef.current.roughness = THREE.MathUtils.lerp(
      materialRef.current.roughness,
      targetRoughness,
      0.03
    );
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.3, 256, 64]} />
        <meshPhysicalMaterial ref={materialRef} {...materialProps} />
      </mesh>
    </group>
  );
}
