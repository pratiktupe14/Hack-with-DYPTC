import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion choreography tokens.
 * GSAP is reserved for scroll-scrubbed cinematic timelines synced with Lenis;
 * Framer Motion owns UI entrances, modal transitions, and route view fades.
 */
export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATIONS = {
  micro: 0.16,
  fast: 0.24,
  base: 0.42,
  cinematic: 0.7,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATIONS.base, ease: CINEMATIC_EASE },
  },
};

export const pageTransitionVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATIONS.fast, ease: CINEMATIC_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: MOTION_DURATIONS.micro, ease: CINEMATIC_EASE },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};
