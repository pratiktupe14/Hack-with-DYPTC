"use client";

import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface GlowBorderProps {
  color?: string;
  secondaryColor?: string;
  className?: string;
  animated?: boolean;
}

/**
 * Subtle top hairline glow border reusable across feature cards, locked mission cards,
 * status banners, and confirmed sponsor highlights (e.g., n8n coral-orange).
 */
export function GlowBorder({
  color = "var(--theme-accent-primary)",
  secondaryColor = "var(--theme-accent-tertiary)",
  className,
  animated = true,
}: GlowBorderProps) {
  const { isReduced } = useMotionMode();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-px opacity-85",
        animated && !isReduced && "animate-border-glow-shift",
        className
      )}
      style={{
        backgroundSize: "200% 100%",
        backgroundImage: `linear-gradient(90deg, transparent 0%, ${color} 32%, ${secondaryColor} 54%, ${color} 72%, transparent 100%)`,
      }}
    />
  );
}

export interface ParticleBackgroundProps {
  colors?: string[];
  density?: number;
  className?: string;
}

const BASE_DOTS = [
  { left: "10%", top: "76%", size: "2px", dur: "11s", delay: "0s", x: "8px" },
  { left: "24%", top: "44%", size: "2.5px", dur: "13s", delay: "-3s", x: "-10px" },
  { left: "39%", top: "82%", size: "2px", dur: "10s", delay: "-5s", x: "11px" },
  { left: "58%", top: "36%", size: "2px", dur: "12s", delay: "-2s", x: "-8px" },
  { left: "73%", top: "72%", size: "2.5px", dur: "11.5s", delay: "-4s", x: "9px" },
  { left: "88%", top: "52%", size: "2px", dur: "14s", delay: "-6s", x: "-10px" },
];

export function ParticleBackground({
  colors = ["#7851D7", "#FF8C32", "#FFC96C"],
  density = 6,
  className,
}: ParticleBackgroundProps) {
  const { isReduced, isBalanced } = useMotionMode();
  if (isReduced) return null;

  const count = Math.min(isBalanced ? Math.max(2, Math.floor(density / 2)) : density, BASE_DOTS.length);
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {BASE_DOTS.slice(0, count).map((d, i) => {
        const c = colors[i % colors.length];
        return (
          <span
            key={i}
            className="animate-ambient-mote absolute rounded-full opacity-70"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              backgroundColor: c,
              boxShadow: `0 0 8px ${c}`,
              ["--mote-dur" as string]: d.dur,
              ["--mote-delay" as string]: d.delay,
              ["--mote-x" as string]: d.x,
            }}
          />
        );
      })}
    </div>
  );
}
