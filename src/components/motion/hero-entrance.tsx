"use client";

import { motion } from "framer-motion";
import { CINEMATIC_EASE, MOTION_TIMINGS } from "@/config/animations";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface HeroEntranceProps {
  children: React.ReactNode;
  stage?: "eyebrow" | "title" | "subtitle" | "description" | "meta" | "status" | "buttons";
  delay?: number;
  className?: string;
}

const STAGE_DELAYS: Record<NonNullable<HeroEntranceProps["stage"]>, number> = {
  eyebrow: MOTION_TIMINGS.heroEyebrowDelay,
  title: MOTION_TIMINGS.heroTitleDelay,
  subtitle: MOTION_TIMINGS.heroSubtitleDelay,
  description: MOTION_TIMINGS.heroDescDelay,
  meta: MOTION_TIMINGS.heroMetaDelay,
  status: MOTION_TIMINGS.heroStatusDelay,
  buttons: MOTION_TIMINGS.heroButtonsDelay,
};

export function HeroEntrance({
  children,
  stage = "description",
  delay,
  className,
}: HeroEntranceProps) {
  const { isReduced } = useMotionMode();
  if (isReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: stage === "title" ? 16 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, delay: delay ?? STAGE_DELAYS[stage], ease: CINEMATIC_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
