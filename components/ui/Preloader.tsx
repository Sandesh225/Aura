"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";

/** Custom cubic bezier for the cinematic reveal slide-up. */
const REVEAL_EASE = [0.76, 0, 0.24, 1] as const;

/** Duration (seconds) for the counter ramp from 0 → 100. */
const COUNTER_DURATION = 2;

/** Duration (seconds) for the overlay slide-up reveal. */
const REVEAL_DURATION = 1.2;

/**
 * AURA Preloader
 *
 * A full-screen cinematic pre-loader sequence:
 * 1. Rapidly counts from 0 → 100% with minimalist typography
 * 2. Counter text slides up and fades out
 * 3. Black overlay slides up to reveal the page underneath
 * 4. Component fully unmounts from the DOM after completion
 */
interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps = {}) {
  const [mounted, setMounted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [counterDone, setCounterDone] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  // Hydration safety — delay render until client-mounted
  useEffect(() => {
    setMounted(true);
  }, []);

  // Motion value drives the 0 → 100 counter
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  // Animate counter on mount
  useEffect(() => {
    const controls = animate(count, 100, {
      duration: COUNTER_DURATION,
      ease: "easeInOut",
      onComplete: () => setCounterDone(true),
    });

    return () => controls.stop();
  }, [count]);

  // Sync the rounded value to the DOM span for performance
  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (counterRef.current) {
        counterRef.current.textContent = `${latest}`;
      }
    });

    return () => unsubscribe();
  }, [rounded]);

  // Fully unmount or skip SSR render
  if (!mounted || isComplete) return null;

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-9999 flex items-center justify-center bg-[#050505]"
          initial={{ y: "0%" }}
          animate={counterDone ? { y: "-100%" } : { y: "0%" }}
          transition={
            counterDone
              ? {
                  duration: REVEAL_DURATION,
                  ease: REVEAL_EASE as [number, number, number, number],
                  delay: 0.3,
                }
              : {}
          }
          onAnimationComplete={() => {
            if (counterDone) {
              setIsComplete(true);
              onComplete?.();
            }
          }}
        >
          {/* Counter text */}
          <motion.div
            className="relative flex items-baseline gap-1"
            animate={
              counterDone
                ? { y: -60, opacity: 0 }
                : { y: 0, opacity: 1 }
            }
            transition={
              counterDone
                ? { duration: 0.4, ease: "easeInOut" }
                : {}
            }
          >
            {/* Percentage number */}
            <span
              ref={counterRef}
              className="text-[clamp(4rem,15vw,12rem)] font-light leading-none tracking-tighter text-[#F5F5F5] tabular-nums"
            >
              0
            </span>
            {/* Percent sign */}
            <span className="text-[clamp(1.5rem,4vw,3rem)] font-extralight tracking-tight text-[#F5F5F5]/40">
              %
            </span>
          </motion.div>

          {/* Subtle bottom accent line */}
          <motion.div
            className="absolute bottom-[20%] left-1/2 h-px -translate-x-1/2 bg-linear-to-r from-transparent via-[#7B61FF]/30 to-transparent"
            initial={{ width: 0 }}
            animate={{ width: "40%" }}
            transition={{
              duration: COUNTER_DURATION,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
