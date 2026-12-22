"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CINEMATIC_EASE, MOTION_TIMINGS } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { useCharacterTheme } from "@/components/providers/character-theme-provider";

/**
 * Route-aware cinematic page transition (380-420ms).
 * - Character-colored light sweep glides smoothly across the top edge on navigation.
 * - Zero white flashes, zero exit delays blocking browser back/forward navigation.
 * - Automatically bypassed in Reduced Motion mode.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const { isReduced } = useMotionMode();
  const { theme } = useCharacterTheme();

  if (isReduced) {
    return <>{children}</>;
  }

  return (
    <div className="relative min-w-0">
      {/* Character-colored horizontal transition sweep */}
      <motion.div
        key={`sweep-${pathname}`}
        aria-hidden="true"
        initial={{ x: "-100%", opacity: 0.95 }}
        animate={{ x: "100%", opacity: 0 }}
        transition={{ duration: 0.56, ease: CINEMATIC_EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[49] h-[3px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${theme.primaryColor} 35%, ${theme.tertiaryColor} 65%, transparent 100%)`,
          boxShadow: `0 0 18px ${theme.primaryColor}`,
        }}
      />

      <motion.div
        key={pathname}
        initial={{ opacity: 0.01, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION_TIMINGS.pageTransitionSec, ease: CINEMATIC_EASE }}
        className="min-w-0"
      >
        {children}
      </motion.div>
    </div>
  );
}
