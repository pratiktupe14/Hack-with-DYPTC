"use client";

import { motion, type Variants } from "framer-motion";
import { CINEMATIC_EASE, SCROLL_PRESETS } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export type ScrollRevealVariant =
  | "fade-up"
  | "fade-down"
  | "slide-left"
  | "slide-right"
  | "scale"
  | "blur-sharp"
  | "card";

export interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

function buildVariants(
  variant: ScrollRevealVariant,
  isBalanced: boolean,
  duration: number
): Variants {
  const d = isBalanced ? SCROLL_PRESETS.mobileOffset : SCROLL_PRESETS.desktopOffset;

  switch (variant) {
    case "fade-down":
      return {
        hidden: { opacity: 0, y: -d },
        visible: { opacity: 1, y: 0, transition: { duration, ease: CINEMATIC_EASE } },
      };
    case "slide-left":
      return {
        hidden: { opacity: 0, x: -d },
        visible: { opacity: 1, x: 0, transition: { duration, ease: CINEMATIC_EASE } },
      };
    case "slide-right":
      return {
        hidden: { opacity: 0, x: d },
        visible: { opacity: 1, x: 0, transition: { duration, ease: CINEMATIC_EASE } },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: SCROLL_PRESETS.cardInitialScale, y: 12 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration, ease: CINEMATIC_EASE },
        },
      };
    case "blur-sharp":
      return {
        hidden: {
          opacity: 0,
          y: isBalanced ? 12 : 20,
          ...(isBalanced ? {} : { filter: "blur(6px)" }),
        },
        visible: {
          opacity: 1,
          y: 0,
          ...(isBalanced ? {} : { filter: "blur(0px)" }),
          transition: { duration: duration + 0.08, ease: CINEMATIC_EASE },
        },
      };
    case "card":
      return {
        hidden: {
          opacity: 0,
          y: isBalanced ? 14 : 24,
          scale: SCROLL_PRESETS.cardInitialScale,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: SCROLL_PRESETS.cardDuration, ease: CINEMATIC_EASE },
        },
      };
    case "fade-up":
    default:
      return {
        hidden: { opacity: 0, y: d },
        visible: { opacity: 1, y: 0, transition: { duration, ease: CINEMATIC_EASE } },
      };
  }
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = SCROLL_PRESETS.sectionDuration,
  className,
}: ScrollRevealProps) {
  const { isReduced, isBalanced } = useMotionMode();

  if (isReduced) {
    return <div className={cn("min-w-0", className)}>{children}</div>;
  }

  return (
    <motion.div
      variants={buildVariants(variant, isBalanced, duration)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: SCROLL_PRESETS.viewportAmount }}
      transition={{ delay }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}
