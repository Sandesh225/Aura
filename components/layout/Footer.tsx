"use client";

import { useRef, useCallback } from "react";
import {
  motion,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { MessageCircle, Code, MessageSquare } from "lucide-react";

/* ═══════════════════════════════════════════
   Magnetic Button
   ═══════════════════════════════════════════ */

interface MagneticButtonProps {
  children: React.ReactNode;
  href: string;
  label: string;
}

function MagneticButton({ children, href, label }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for the magnetic pull
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      // Pull strength — the button subtly moves toward the cursor
      x.set((e.clientX - centerX) * 0.3);
      y.set((e.clientY - centerY) * 0.3);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-flex items-center gap-2.5 rounded-full border border-foreground/10 bg-foreground/5 px-5 py-3 text-sm font-medium text-foreground/70 transition-colors duration-300 hover:border-accent/30 hover:text-foreground"
    >
      {children}
      {/* Hover glow */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.a>
  );
}

/* ═══════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════ */

const NAV_LINKS = [
  { label: "Twitter", href: "https://twitter.com", icon: <MessageCircle className="h-4 w-4" /> },
  { label: "GitHub", href: "https://github.com", icon: <Code className="h-4 w-4" /> },
  { label: "Discord", href: "https://discord.com", icon: <MessageSquare className="h-4 w-4" /> },
];

const FOOTER_LINKS = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Docs", href: "#" },
];

export default function Footer() {
  return (
    <footer
      className="sticky bottom-0 z-[-1] flex h-[80vh] w-full flex-col justify-between overflow-hidden bg-background px-6 pb-8 pt-16 sm:px-12"
    >
      {/* Top section: links and CTA */}
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 sm:flex-row sm:items-start sm:justify-between">
        {/* Left — tagline */}
        <div className="max-w-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-accent/60">
            Join the ecosystem
          </p>
          <p className="mt-3 text-base text-muted/50 leading-relaxed">
            AURA is building the identity layer for the next internet. 
            Own your data. Prove without revealing. Be everywhere.
          </p>
        </div>

        {/* Right — magnetic social buttons */}
        <div className="flex flex-wrap gap-3">
          {NAV_LINKS.map((link) => (
            <MagneticButton key={link.label} href={link.href} label={`Visit AURA on ${link.label}`}>
              {link.icon}
              {link.label}
            </MagneticButton>
          ))}
        </div>
      </div>

      {/* Bottom section: giant AURA text + legal */}
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Massive typography treatment */}
        <div className="pointer-events-none select-none overflow-hidden relative">
          <motion.span
            className="block font-bold leading-none tracking-tighter text-transparent bg-clip-text animate-aurora-text"
            style={{ 
              fontSize: "clamp(6rem, 15vw, 18rem)",
              backgroundImage: "linear-gradient(90deg, var(--color-foreground) 0%, var(--color-accent) 50%, var(--color-foreground) 100%)",
              backgroundSize: "200% auto",
              opacity: 0.15
            }}
            initial={{ y: "30%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            AURA
          </motion.span>
        </div>

        {/* Footer bar */}
        <div className="mt-4 flex flex-col items-start justify-between gap-4 border-t border-foreground/5 pt-6 text-xs text-muted/30 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AURA. All rights reserved.</p>
          <div className="flex gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-foreground/50"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
