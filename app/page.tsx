"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, type Variants, useScroll, useTransform } from "framer-motion";
import Preloader from "@/components/ui/Preloader";
import ScrollSections from "@/components/ui/ScrollSections";

/** Dynamically import the R3F Scene — keeps Three.js out of the initial bundle */
const Scene = dynamic(() => import("@/components/canvas/Scene"), { ssr: false });
import BentoGrid from "@/components/ui/BentoGrid";
import Footer from "@/components/layout/Footer";

/** Cinematic cubic bezier used throughout AURA */
const REVEAL_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Stagger container for the hero text reveal */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/** Individual line item slide-up reveal */
const itemVariants: Variants = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: { duration: 1, ease: REVEAL_EASE },
  },
};

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Track scroll for cinematic fade out of the hero text
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Parallax effect for the background "AURA"
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"]
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <>
      <Preloader onComplete={() => setHeroReady(true)} />

      {/* Main content wrapper — bg-background hides footer underneath */}
      <main className="relative z-10 bg-background">

        {/* ══════════════════════════════════════════
            SCROLL CONTAINER — 400vh of scroll room
            for GSAP ScrollTrigger to scrub through
            ══════════════════════════════════════════ */}
        <div ref={scrollContainerRef} className="relative" style={{ height: "400vh" }}>

          {/* ── Sticky Viewport Layer ── */}
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            {/* Z-0: Giant background typography */}
            <motion.div 
              style={{ y: backgroundY }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <span className="text-[25vw] font-bold leading-none tracking-tighter text-foreground/3 select-none drop-shadow-[0_0_15px_rgba(123,97,255,0.15)] dark:drop-shadow-none transition-all duration-700">
                AURA
              </span>
            </motion.div>

            {/* Z-10: 3D Canvas Scene (pinned) */}
            <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
              {heroReady && (
                <Scene scrollContainerRef={scrollContainerRef} />
              )}
            </div>

            {/* Z-20: Hero foreground text */}
            <motion.div 
              style={{ opacity: heroOpacity }}
              className="absolute bottom-20 left-6 sm:left-12 z-20 pointer-events-none"
            >
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={heroReady ? "visible" : "hidden"}
                className="flex flex-col items-start"
              >
                <div className="overflow-hidden pb-2">
                  <motion.h1
                    variants={itemVariants}
                    className="font-medium leading-[0.9] tracking-tighter text-foreground"
                    style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}
                  >
                    DIGITAL PRESENCE,
                  </motion.h1>
                </div>

                <div className="overflow-hidden pb-4">
                  <motion.div variants={itemVariants}>
                    <span
                      style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}
                      className="font-medium leading-[0.9] tracking-tighter bg-linear-to-r from-foreground via-[#7B61FF] to-foreground bg-clip-text text-transparent"
                    >
                      REDEFINED.
                    </span>
                  </motion.div>
                </div>

                <div className="overflow-hidden mt-6">
                  <motion.p
                    variants={itemVariants}
                    className="max-w-xl font-light text-muted"
                    style={{ fontSize: "clamp(0.875rem, 1.25vw, 1.25rem)" }}
                  >
                    A next-generation identity layer for the internet.
                  </motion.p>
                </div>
                <div className="overflow-hidden">
                  <motion.p
                    variants={itemVariants}
                    className="max-w-xl font-light text-muted"
                    style={{ fontSize: "clamp(0.875rem, 1.25vw, 1.25rem)" }}
                  >
                    Own your narrative. Amplify your signal.
                  </motion.p>
                </div>

                <div className="overflow-hidden mt-8">
                  <motion.div
                    variants={itemVariants}
                    className="h-px w-48 bg-linear-to-r from-transparent via-accent/40 to-transparent"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <div
              className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 pointer-events-none transition-opacity duration-1000"
              style={{ opacity: heroReady ? 1 : 0 }}
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted/50">
                Scroll
              </span>
              <div className="relative h-8 w-px overflow-hidden bg-muted/10">
                <div className="animate-scroll-line absolute left-0 top-0 h-3 w-full bg-linear-to-b from-accent/60 to-transparent" />
              </div>
            </div>
          </div>

          {/* ── Scrollytelling Text Overlays ── */}
          <ScrollSections />
        </div>

        {/* ── Features Bento Grid ── */}
        <BentoGrid />
      </main>

      {/* Footer sits OUTSIDE main, with sticky bottom-0 z-[-1].
          Main's bg-background scrolls over it, revealing it at the end. */}
      <Footer />
    </>
  );
}
