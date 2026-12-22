"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  durationMs = 1100,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const { isReduced } = useMotionMode();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || isReduced) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, isReduced, value, durationMs]);

  const renderedValue = isReduced ? value : display;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {renderedValue.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
