"use client";

import { useRef, useState } from "react";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface HolographicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function HolographicCard({
  interactive = false,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: HolographicCardProps) {
  const { isFull, isReduced } = useMotionMode();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!interactive || !isFull || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    if (spot.active) setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-platinum-white/12 bg-surface-1/75 p-5 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 sm:p-6",
        interactive &&
          !isReduced &&
          "cursor-pointer hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--theme-accent-primary)_60%,rgba(244,244,245,0.25))] hover:shadow-[0_12px_36px_-18px_var(--theme-glow)] active:scale-[0.99]",
        interactive &&
          isReduced &&
          "cursor-pointer hover:border-[color-mix(in_srgb,var(--theme-accent-primary)_60%,rgba(244,244,245,0.25))]",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-75 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--theme-accent-primary), var(--theme-accent-tertiary), transparent)",
        }}
      />
      {interactive && isFull ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${spot.x}% ${spot.y}%, color-mix(in srgb, var(--theme-accent-primary) 18%, transparent), transparent 70%)`,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
