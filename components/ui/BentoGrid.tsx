"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import {
  Shield,
  Brain,
  Globe,
  Fingerprint,
  Layers,
} from "lucide-react";

/* ═══════════════════════════════════════════
   Feature Data
   ═══════════════════════════════════════════ */

interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  /** CSS grid span classes */
  className: string;
}

const FEATURES: Feature[] = [
  {
    title: "Zero-Knowledge Proofs",
    description:
      "Verify your identity without revealing sensitive data. Cryptographic assertions that protect your privacy by design.",
    icon: Shield,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Neural Sync",
    description:
      "AI-powered behavioral biometrics that adapt to your unique interaction patterns in real time.",
    icon: Brain,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Global State",
    description:
      "A persistent, decentralized identity layer that follows you across every application and chain.",
    icon: Globe,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Biometric Keys",
    description:
      "Hardware-backed authentication using fingerprint, face, and iris recognition with on-device processing.",
    icon: Fingerprint,
    className: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Composable Identity",
    description:
      "Modular identity primitives that stack, combine, and interoperate across protocols and platforms.",
    icon: Layers,
    className: "md:col-span-2 md:row-span-1",
  },
];

/* ═══════════════════════════════════════════
   Spotlight Card
   ═══════════════════════════════════════════ */

function SpotlightCard({
  feature,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  // Radial gradient that follows the cursor
  const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(123,97,255,0.15), transparent 60%)`;

  const Icon = feature.icon;

  return (
    <motion.div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/3 backdrop-blur-md ${feature.className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {/* Spotlight hover gradient */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBackground }}
      />

      {/* Subtle border glow on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(123,97,255,0.3), transparent 50%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />

      {/* Content */}
      <div className={`relative z-10 flex h-full flex-col p-6 sm:p-8 ${feature.className.includes("row-span-2") ? "justify-center gap-2" : "justify-between"}`}>
        <div>
          {/* Icon */}
          <div className={`${feature.className.includes("row-span-2") ? "h-16 w-16 mb-8" : "h-12 w-12 mb-6"} flex items-center justify-center rounded-2xl border border-foreground/10 bg-foreground/5`}>
            <Icon className={`${feature.className.includes("row-span-2") ? "h-8 w-8" : "h-5 w-5"} text-accent`} />
          </div>

          {/* Title */}
          <h3
            className="font-medium tracking-tight text-foreground"
            style={{ fontSize: feature.className.includes("row-span-2") ? "clamp(1.5rem, 2.5vw, 2.5rem)" : "clamp(1.1rem, 1.5vw, 1.5rem)" }}
          >
            {feature.title}
          </h3>
        </div>

        {/* Description */}
        <p className={`mt-3 leading-relaxed text-muted/70 ${feature.className.includes("row-span-2") ? "text-base sm:text-lg max-w-sm mt-4" : "text-sm sm:text-base"}`}>
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   Bento Grid
   ═══════════════════════════════════════════ */

export default function BentoGrid() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-accent">
            Ecosystem
          </p>
          <h2
            className="font-medium leading-[0.95] tracking-tighter text-foreground"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Built for the next era
            <br />
            of digital identity.
          </h2>
          <p className="mt-4 max-w-lg text-base text-muted/60">
            A modular stack of identity primitives — cryptographic, biometric,
            and behavioral — designed to compose seamlessly.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid auto-rows-[minmax(180px,1fr)] grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <SpotlightCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
