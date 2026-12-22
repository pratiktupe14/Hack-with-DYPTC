"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { EnvironmentBackdropConfig } from "@/config/environments";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export interface EnvironmentBackdropProps {
  environment: EnvironmentBackdropConfig;
  accentColor?: string;
  secondaryColor?: string;
  priority?: boolean;
  /** Controls left-to-right readability scrim intensity. */
  scrim?: "hero" | "centered" | "subtle";
  /** Disable scroll-linked parallax for nested compact containers if needed. */
  parallax?: boolean;
  className?: string;
}

/**
 * Full-bleed widescreen cinematic environment layer that blends seamlessly into
 * Cosmic Black (#050610) with zero rectangular card borders or generic 3D objects.
 *
 * Includes a single responsive `<Image />` (avoiding duplicate mobile/desktop
 * downloads), GPU-composited scroll-grounded parallax, and per-theme directional
 * lighting beams, disabled cleanly when `prefers-reduced-motion` is enabled.
 */
export function EnvironmentBackdrop({
  environment,
  accentColor = "#7851D7",
  secondaryColor = "#FF8C32",
  priority = false,
  scrim = "hero",
  parallax = true,
  className,
}: EnvironmentBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const enableParallax = parallax && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const scaleDepth = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  const focal = environment.focal ?? "82% 35%";
  const secondaryFocal = environment.secondaryFocal ?? "15% 80%";
  const lightingAngle = environment.lightingAngle ?? "128deg";
  const washOpacity = environment.washOpacity ?? 0.28;
  const rimColor = environment.rimColor ?? accentColor;
  const desktopPos = environment.objectPosition ?? "center center";
  const mobilePos = environment.mobileObjectPosition ?? desktopPos;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden bg-cosmic-black",
        className
      )}
    >
      <motion.div
        style={enableParallax ? { y: yOffset, scale: scaleDepth } : undefined}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={environment.imagePath}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          quality={85}
          className="object-cover opacity-85 [object-position:var(--env-pos-mobile)] sm:[object-position:var(--env-pos-desktop)]"
          style={
            {
              "--env-pos-mobile": mobilePos,
              "--env-pos-desktop": desktopPos,
            } as React.CSSProperties
          }
        />
      </motion.div>

      {/* Per-theme directional key light & rim beam */}
      <div
        className="absolute inset-0 mix-blend-screen"
        style={{
          opacity: washOpacity,
          background: [
            `radial-gradient(ellipse 62% 58% at ${focal}, ${accentColor}99 0%, transparent 65%)`,
            `radial-gradient(ellipse 46% 48% at ${secondaryFocal}, ${secondaryColor}66 0%, transparent 66%)`,
            `linear-gradient(${lightingAngle}, transparent 35%, ${rimColor}2E 70%, transparent 96%)`,
          ].join(", "),
        }}
      />

      {/* Cinematic readability scrim blending seamlessly into page background */}
      {scrim === "centered" ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(5,6,16,0.32) 0%, rgba(5,6,16,0.78) 72%, #050610 100%), linear-gradient(180deg, rgba(5,6,16,0.68) 0%, rgba(5,6,16,0.20) 38%, rgba(5,6,16,0.65) 82%, #050610 100%)",
          }}
        />
      ) : scrim === "subtle" ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #050610 0%, rgba(5,6,16,0.72) 25%, rgba(5,6,16,0.78) 75%, #050610 100%)",
          }}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,6,16,0.94) 0%, rgba(5,6,16,0.74) 44%, rgba(5,6,16,0.26) 78%, rgba(5,6,16,0.44) 100%), linear-gradient(180deg, rgba(5,6,16,0.66) 0%, rgba(5,6,16,0.12) 35%, rgba(5,6,16,0.54) 82%, #050610 100%)",
          }}
        />
      )}
    </div>
  );
}
