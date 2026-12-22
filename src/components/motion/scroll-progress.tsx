"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useMotionMode } from "@/components/providers/motion-provider";
import { useCharacterTheme } from "@/components/providers/character-theme-provider";
import { CINEMATIC_EASE } from "@/config/animations";

/**
 * Thin character-colored top reading progress bar + animated Scroll-to-Top button.
 * Native scrolling is never hijacked.
 */
export function ScrollProgress() {
  const { isReduced } = useMotionMode();
  const { theme } = useCharacterTheme();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleTop = () => {
    window.scrollTo({ top: 0, behavior: isReduced ? "auto" : "smooth" });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        className="pointer-events-none fixed inset-x-0 top-0 z-[48] h-[2px] origin-left"
        style={{
          scaleX: isReduced ? scrollYProgress : smoothScaleX,
          background: `linear-gradient(90deg, ${theme.primaryColor}, ${theme.secondaryColor}, ${theme.tertiaryColor})`,
          boxShadow: isReduced ? undefined : `0 0 10px ${theme.primaryColor}`,
        }}
      />

      <AnimatePresence>
        {showTop ? (
          <motion.button
            key="scroll-top-btn"
            type="button"
            aria-label="Scroll to top"
            onClick={handleTop}
            initial={isReduced ? false : { opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={isReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
            whileHover={isReduced ? undefined : { scale: 1.08 }}
            whileTap={isReduced ? undefined : { scale: 0.94 }}
            className="fixed right-4 bottom-5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-midnight-navy/88 text-platinum-white shadow-xl backdrop-blur-md transition-colors hover:border-metallic-gold/70 hover:text-metallic-gold sm:right-6 sm:bottom-6"
            style={{
              boxShadow: `0 8px 24px -8px rgba(0,0,0,0.65), 0 0 14px -4px ${theme.primaryColor}66`,
            }}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
