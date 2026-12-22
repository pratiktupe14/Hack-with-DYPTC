"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Shield } from "lucide-react";
import { INTRO_SESSION_KEY, MOTION_TIMINGS, CINEMATIC_EASE } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { isPortalRoute } from "@/config/theme-resolver";

const INTRO_PARTICLES = [
  { left: "14%", top: "72%", size: "2.5px", color: "#A78BFA", x: "18px", dur: "1.9s", delay: "0s" },
  { left: "26%", top: "30%", size: "2px", color: "#38BDF8", x: "-14px", dur: "1.8s", delay: "0.1s" },
  { left: "38%", top: "78%", size: "3px", color: "#FFC96C", x: "12px", dur: "1.7s", delay: "0.05s" },
  { left: "62%", top: "28%", size: "2.5px", color: "#FF8C32", x: "-18px", dur: "1.85s", delay: "0.12s" },
  { left: "74%", top: "70%", size: "2px", color: "#FFC96C", x: "-12px", dur: "1.75s", delay: "0.08s" },
  { left: "86%", top: "40%", size: "2.5px", color: "#7851D7", x: "10px", dur: "1.9s", delay: "0.15s" },
];

/**
 * Once-per-session cinematic opening overlay (max 1.85s).
 * - Runs only on initial visit to `/` in a browser session.
 * - Never blocks portals, subpages, or reduced-motion users.
 * - Includes an accessible Skip button with zero artificial loading delay.
 */
export function CinematicIntro() {
  const pathname = usePathname() ?? "/";
  const { isReduced, ready } = useMotionMode();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (pathname !== "/" || isPortalRoute(pathname) || isReduced) return;

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") return;
      // Check OS reduced motion directly before showing
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      return;
    }

    const startId = window.requestAnimationFrame(() => setVisible(true));
    const endTimer = window.setTimeout(() => {
      setVisible(false);
    }, MOTION_TIMINGS.introMaxMs);

    return () => {
      window.cancelAnimationFrame(startId);
      window.clearTimeout(endTimer);
    };
  }, [ready, pathname, isReduced]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="hwd-cinematic-intro"
          role="dialog"
          aria-modal="false"
          aria-label="Hack With DYPTC 2027 opening sequence"
          data-testid="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: CINEMATIC_EASE } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050610] text-platinum-white"
        >
          {/* Ambient purple/orange cosmos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 48% at 30% 42%, rgba(120,81,215,0.30), transparent 68%), radial-gradient(ellipse 55% 48% at 72% 58%, rgba(255,140,50,0.24), transparent 68%)",
            }}
          />

          {/* Subtle cosmic particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {INTRO_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="animate-ambient-mote absolute rounded-full"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 10px ${p.color}`,
                  ["--mote-x" as string]: p.x,
                  ["--mote-dur" as string]: p.dur,
                  ["--mote-delay" as string]: p.delay,
                }}
              />
            ))}
          </div>

          {/* Expanding energy pulse behind logo */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.35, 1.65], opacity: [0, 0.7, 0] }}
            transition={{ duration: 1.45, ease: CINEMATIC_EASE }}
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-metallic-gold/55 sm:h-80 sm:w-80"
            style={{
              boxShadow:
                "0 0 60px rgba(120,81,215,0.55), inset 0 0 40px rgba(255,140,50,0.35)",
            }}
          />

          {/* Emblem + HWD 2027 logo reveal with metallic sweep */}
          <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
              className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-metallic-gold/55 bg-gradient-to-br from-[#7851D7]/35 via-[#080A20] to-[#FF8C32]/30 shadow-[0_0_40px_rgba(120,81,215,0.45)] sm:h-20 sm:w-20"
            >
              <Shield className="h-8 w-8 text-metallic-gold sm:h-10 sm:w-10" aria-hidden="true" />
              <motion.span
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "230%" }}
                transition={{ duration: 0.85, delay: 0.3, ease: CINEMATIC_EASE }}
                className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: CINEMATIC_EASE }}
              className="space-y-1.5"
            >
              <p className="font-mono text-[10px] tracking-[0.38em] text-platinum-white/75 uppercase sm:text-xs">
                E-Cell DYPTC Presents
              </p>
              <h2
                className="animate-intro-sweep bg-clip-text font-display text-4xl font-black tracking-[0.14em] text-transparent uppercase sm:text-6xl"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #D8DCE8 0%, #FFFFFF 35%, #FFC96C 52%, #FFFFFF 68%, #A78BFA 100%)",
                }}
              >
                HWD 2027
              </h2>
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.2em" }}
                animate={{ opacity: 0.9, letterSpacing: "0.42em" }}
                transition={{ duration: 0.6, delay: 0.45, ease: CINEMATIC_EASE }}
                className="font-heading text-[11px] font-semibold text-fire-orange uppercase sm:text-xs"
              >
                Agents Assemble
              </motion.p>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={dismiss}
            data-testid="skip-intro-btn"
            className="absolute right-5 bottom-6 z-20 cursor-pointer rounded-full border border-white/20 bg-surface-1/75 px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-platinum-white/85 uppercase backdrop-blur-md transition-colors hover:border-metallic-gold/70 hover:text-metallic-gold sm:right-8 sm:bottom-8"
          >
            Skip Intro
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
