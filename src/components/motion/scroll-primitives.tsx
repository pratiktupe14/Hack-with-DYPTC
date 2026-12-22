"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { CINEMATIC_EASE, SCROLL_PRESETS } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* StaggerContainer & StaggerItem                                             */
/* -------------------------------------------------------------------------- */
export function StaggerContainer({
  children,
  className,
  stagger = SCROLL_PRESETS.staggerStep,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const { isReduced } = useMotionMode();

  if (isReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: SCROLL_PRESETS.viewportAmount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: 0.04,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  variant = "card",
  className,
}: {
  children: React.ReactNode;
  variant?: "card" | "fade-up" | "slide-left" | "slide-right" | "scale";
  className?: string;
}) {
  const { isReduced, isBalanced } = useMotionMode();

  if (isReduced) {
    return <div className={cn("min-w-0", className)}>{children}</div>;
  }

  const d = isBalanced ? 14 : 24;
  const hidden =
    variant === "slide-left"
      ? { opacity: 0, x: -d }
      : variant === "slide-right"
        ? { opacity: 0, x: d }
        : variant === "scale"
          ? { opacity: 0, scale: 0.94 }
          : variant === "fade-up"
            ? { opacity: 0, y: d }
            : { opacity: 0, y: d, scale: SCROLL_PRESETS.cardInitialScale };

  return (
    <motion.div
      variants={{
        hidden,
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: SCROLL_PRESETS.cardDuration, ease: CINEMATIC_EASE },
        },
      }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* AnimatedHeading                                                            */
/* -------------------------------------------------------------------------- */
export function AnimatedHeading({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { isReduced, isBalanced } = useMotionMode();
  if (isReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: isBalanced ? 14 : 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: SCROLL_PRESETS.headingDuration, delay, ease: CINEMATIC_EASE }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* ImageReveal — smooth clip-path mask reveal                                 */
/* -------------------------------------------------------------------------- */
export function ImageReveal({
  children,
  className,
  delay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { isReduced } = useMotionMode();
  if (isReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(0 100% 0 0 round 1rem)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0 round 1rem)" }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.78, delay, ease: CINEMATIC_EASE }}
      className={cn("min-w-0 overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollLineDraw — horizontal expanding hairline divider                     */
/* -------------------------------------------------------------------------- */
export function ScrollLineDraw({
  className,
  color = "var(--theme-accent-tertiary)",
  origin = "left",
}: {
  className?: string;
  color?: string;
  origin?: "left" | "center";
}) {
  const { isReduced } = useMotionMode();

  if (isReduced) {
    return (
      <div
        aria-hidden="true"
        className={cn("h-px w-full opacity-70", className)}
        style={{
          background:
            origin === "center"
              ? `linear-gradient(90deg, transparent, ${color}, transparent)`
              : `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      whileInView={{ scaleX: 1, opacity: 0.9 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
      className={cn("h-px w-full", className)}
      style={{
        transformOrigin: origin === "center" ? "center center" : "left center",
        background:
          origin === "center"
            ? `linear-gradient(90deg, transparent, ${color}, transparent)`
            : `linear-gradient(90deg, ${color}, transparent)`,
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxBackground — subtle GPU-only vertical depth on decorative layers   */
/* -------------------------------------------------------------------------- */
export function ParallaxBackground({
  children,
  range = 32,
  className,
}: {
  children: React.ReactNode;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { isFull } = useMotionMode();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {isFull ? (
        <motion.div style={{ y }} className="absolute -inset-y-10 inset-x-0">
          {children}
        </motion.div>
      ) : (
        <div className="absolute inset-0">{children}</div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* TimelineProgress — scroll-scrubbed line drawing (vertical or horizontal)   */
/* -------------------------------------------------------------------------- */
export function TimelineProgress({
  orientation = "vertical",
  className,
  targetRef,
}: {
  orientation?: "vertical" | "horizontal";
  className?: string;
  targetRef: React.RefObject<HTMLElement | null>;
}) {
  const { isReduced } = useMotionMode();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: orientation === "vertical" ? ["start 80%", "end 30%"] : ["start 85%", "end 45%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const isVert = orientation === "vertical";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute overflow-hidden rounded-full bg-white/10",
        isVert ? "top-4 bottom-4 left-[1.15rem] w-[2px]" : "top-5 right-6 left-6 h-[2px]",
        className
      )}
    >
      <motion.div
        className="h-full w-full"
        style={{
          transformOrigin: isVert ? "top center" : "left center",
          scaleY: isVert ? (isReduced ? 1 : smooth) : 1,
          scaleX: isVert ? 1 : isReduced ? 1 : smooth,
          background:
            "linear-gradient(180deg, #FF8C32 0%, #7851D7 50%, #FFC96C 100%)",
          boxShadow: isReduced ? undefined : "0 0 12px rgba(255,201,108,0.65)",
          ...(isVert
            ? {}
            : {
                background:
                  "linear-gradient(90deg, #7851D7 0%, #FFC96C 52%, #FF8C32 100%)",
              }),
        }}
      />
    </div>
  );
}
