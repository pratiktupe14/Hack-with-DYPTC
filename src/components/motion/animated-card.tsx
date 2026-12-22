"use client";

import { useRef, useState } from "react";
import { useMotionMode } from "@/components/providers/motion-provider";
import { cn } from "@/lib/utils";

export interface AnimatedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enable subtle 3D tilt (<=3deg) & spotlight on desktop hover. Never enable on forms or tables. */
  tilt?: boolean;
  /** Optional custom spotlight/border accent color (CSS color). */
  accentColor?: string;
}

/**
 * Interactive premium card surface.
 * - Desktop (Full Cinematic): max 3deg tilt, cursor-following radial spotlight, subtle elevation.
 * - Balanced / Mobile: touch press feedback only, zero cursor handlers.
 * - Reduced: completely static.
 */
export function AnimatedCard({
  tilt = true,
  accentColor,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: AnimatedCardProps) {
  const { isFull, isReduced } = useMotionMode();
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [rot, setRot] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const enableTilt = tilt && isFull;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!enableTilt || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setSpot({ x: px * 100, y: py * 100, active: true });
    // Max ±3 degrees subtle tilt
    setRot({
      rx: (0.5 - py) * 5.2,
      ry: (px - 0.5) * 5.2,
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    if (!enableTilt) return;
    setSpot((s) => ({ ...s, active: false }));
    setRot({ rx: 0, ry: 0 });
  };

  const glow = accentColor ?? "var(--theme-accent-primary)";

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-platinum-white/12 bg-surface-1/75 transition-[transform,border-color,box-shadow] duration-200 ease-out",
        !isReduced && "hover:-translate-y-0.5 active:scale-[0.99]",
        className
      )}
      style={{
        ...style,
        transform:
          enableTilt && spot.active
            ? `perspective(900px) rotateX(${rot.rx}deg) rotateY(${rot.ry}deg) translateY(-2px)`
            : undefined,
      }}
      {...props}
    >
      {enableTilt ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, color-mix(in srgb, ${glow} 22%, transparent), transparent 72%)`,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
