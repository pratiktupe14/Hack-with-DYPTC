"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CINEMATIC_EASE } from "@/lib/animations";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

export interface FullImageCharacterBannerProps {
  variant: "iron-man" | "thor" | "hulk" | "doctor-doom";
  imageSrc: string;
  imageAlt: string;
  width?: number;
  height?: number;
  children: React.ReactNode;
  className?: string;
  compactBanner?: boolean;
}

interface VariantVisual {
  bgColor: string;
  topPadding: string;
  topBorder: string;
  blurBg: string;
  contentWash: string;
  motes: Array<{ left: string; top: string; color: string; dur: string; delay: string; x: string }>;
}

const VARIANT_CONFIG: Record<FullImageCharacterBannerProps["variant"], VariantVisual> = {
  "iron-man": {
    bgColor: "#080810",
    topPadding: "pt-[72px]",
    topBorder: "linear-gradient(90deg, transparent, #B91C1C, #FBBF24, #38BDF8, transparent)",
    blurBg:
      "radial-gradient(ellipse 60% 55% at 28% 45%, rgba(56,189,248,0.22), transparent 55%), radial-gradient(ellipse 55% 55% at 75% 45%, rgba(185,28,28,0.28), rgba(8,8,16,0.9) 100%)",
    contentWash:
      "linear-gradient(180deg, rgba(185,28,28,0.10) 0%, rgba(251,191,36,0.04) 35%, rgba(8,8,16,0) 100%)",
    motes: [
      { left: "14%", top: "78%", color: "#38BDF8", dur: "8s", delay: "0s", x: "8px" },
      { left: "28%", top: "64%", color: "#FBBF24", dur: "10s", delay: "-3s", x: "-10px" },
      { left: "52%", top: "82%", color: "#B91C1C", dur: "9s", delay: "-5s", x: "12px" },
      { left: "74%", top: "70%", color: "#FBBF24", dur: "11s", delay: "-2s", x: "-8px" },
      { left: "86%", top: "76%", color: "#38BDF8", dur: "8.5s", delay: "-6s", x: "10px" },
    ],
  },
  thor: {
    bgColor: "#050B18",
    topPadding: "pt-[72px]",
    topBorder:
      "linear-gradient(90deg, transparent, #00BFFF, #67E8F9, #FBBF24, #7C3AED, transparent)",
    blurBg:
      "radial-gradient(ellipse 65% 55% at 50% 40%, rgba(0,191,255,0.22), rgba(124,58,237,0.16) 45%, rgba(5,11,24,0.88) 100%)",
    contentWash:
      "linear-gradient(180deg, rgba(0,191,255,0.08) 0%, rgba(124,58,237,0.05) 35%, rgba(5,11,24,0) 100%)",
    motes: [
      { left: "12%", top: "76%", color: "#67E8F9", dur: "7.5s", delay: "0s", x: "10px" },
      { left: "34%", top: "66%", color: "#00BFFF", dur: "9s", delay: "-2s", x: "-12px" },
      { left: "56%", top: "80%", color: "#7C3AED", dur: "10s", delay: "-4s", x: "8px" },
      { left: "72%", top: "62%", color: "#FBBF24", dur: "8.5s", delay: "-1s", x: "-8px" },
      { left: "88%", top: "74%", color: "#67E8F9", dur: "9.5s", delay: "-5s", x: "10px" },
    ],
  },
  hulk: {
    bgColor: "#050A08",
    topPadding: "pt-[74px]",
    topBorder:
      "linear-gradient(90deg, transparent, #38BDF8, #581C87, #22C55E, #84CC16, transparent)",
    blurBg:
      "radial-gradient(ellipse 55% 55% at 24% 45%, rgba(56,189,248,0.24), rgba(88,28,135,0.18) 50%, transparent 75%), radial-gradient(ellipse 55% 55% at 76% 45%, rgba(34,197,94,0.24), rgba(132,204,22,0.12) 45%, rgba(5,10,8,0.9) 100%)",
    contentWash:
      "linear-gradient(180deg, rgba(34,197,94,0.11) 0%, rgba(132,204,22,0.04) 38%, rgba(5,10,8,0) 100%)",
    motes: [
      { left: "10%", top: "80%", color: "#38BDF8", dur: "8.5s", delay: "0s", x: "8px" },
      { left: "26%", top: "68%", color: "#22C55E", dur: "9.5s", delay: "-3s", x: "-8px" },
      { left: "48%", top: "84%", color: "#84CC16", dur: "10s", delay: "-5s", x: "10px" },
      { left: "72%", top: "76%", color: "#22C55E", dur: "9s", delay: "-1s", x: "-10px" },
      { left: "88%", top: "72%", color: "#84CC16", dur: "8s", delay: "-4s", x: "8px" },
    ],
  },
  "doctor-doom": {
    bgColor: "#020604",
    topPadding: "pt-[74px]",
    topBorder:
      "linear-gradient(90deg, transparent, #064E3B, #00FF88, #CBD5E1, #D4AF37, #064E3B, transparent)",
    blurBg:
      "radial-gradient(ellipse 58% 58% at 28% 42%, rgba(0,255,136,0.22), rgba(6,78,59,0.28) 52%, rgba(2,6,4,0.92) 100%), radial-gradient(ellipse 50% 50% at 78% 45%, rgba(6,78,59,0.28), transparent 72%)",
    contentWash:
      "linear-gradient(180deg, rgba(0,255,136,0.08) 0%, rgba(6,78,59,0.09) 35%, rgba(2,6,4,0) 100%)",
    motes: [
      { left: "14%", top: "74%", color: "#00FF88", dur: "9s", delay: "0s", x: "8px" },
      { left: "32%", top: "82%", color: "#CBD5E1", dur: "11s", delay: "-3s", x: "-8px" },
      { left: "54%", top: "70%", color: "#00FF88", dur: "8.5s", delay: "-2s", x: "10px" },
      { left: "74%", top: "78%", color: "#D4AF37", dur: "10.5s", delay: "-5s", x: "-10px" },
      { left: "88%", top: "68%", color: "#00FF88", dur: "9.5s", delay: "-4s", x: "8px" },
    ],
  },
};

/**
 * Uncropped, aspect-ratio-preserving HD character banner.
 *
 * - Starts below the sticky navbar (`pt-[72px]`/`pt-[74px]`) so zero faces/masks/weapons are covered.
 * - Uses `width: 100%; height: auto; object-fit: contain; object-position: center` on a static Next.js <Image />.
 * - Blurred, darkened background extensions maintain widescreen balance.
 * - All headings, badges, and content render cleanly BELOW the artwork.
 */
export function FullImageCharacterBanner({
  variant,
  imageSrc,
  imageAlt,
  width = 1920,
  height = 1080,
  children,
  className,
  compactBanner = false,
}: FullImageCharacterBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const cfg = VARIANT_CONFIG[variant];

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10",
        cfg.topPadding,
        className
      )}
      style={{ backgroundColor: cfg.bgColor }}
    >
      {/* Full-width cinematic artwork band — complete image visible, zero navbar overlap */}
      <div className="relative w-full overflow-hidden">
        {/* Blurred darkened ambient background extension behind the sharp artwork */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={imageSrc}
            alt=""
            fill
            priority
            quality={50}
            sizes="100vw"
            className="scale-110 object-cover object-center opacity-35 blur-2xl"
          />
          <div className="absolute inset-0" style={{ background: cfg.blurBg }} />
        </div>

        {/* Theme-specific restrained ambient lighting behind the sharp artwork */}
        {variant === "thor" ? (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0",
              !prefersReducedMotion && "animate-thor-lightning"
            )}
            style={{
              background:
                "radial-gradient(ellipse 40% 45% at 18% 22%, rgba(103,232,249,0.42), transparent 70%), radial-gradient(ellipse 35% 40% at 54% 18%, rgba(0,191,255,0.34), transparent 68%), radial-gradient(ellipse 30% 35% at 86% 26%, rgba(124,58,237,0.3), transparent 70%)",
            }}
          />
        ) : variant === "iron-man" ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 26% 52%, rgba(56,189,248,0.16), transparent 45%), radial-gradient(circle at 78% 48%, rgba(251,191,36,0.12), transparent 45%)",
            }}
          />
        ) : variant === "hulk" ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 42% 48% at 22% 45%, rgba(56,189,248,0.16), transparent 68%), radial-gradient(ellipse 42% 48% at 78% 48%, rgba(34,197,94,0.18), transparent 68%)",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0",
              !prefersReducedMotion && "animate-doom-mystic"
            )}
            style={{
              background:
                "radial-gradient(ellipse 40% 48% at 26% 36%, rgba(0,255,136,0.22), transparent 70%), radial-gradient(ellipse 38% 45% at 74% 42%, rgba(212,175,55,0.10), transparent 70%)",
            }}
          />
        )}

        {/* Sharp, static, completely uncropped character image (width:100%, height:auto, object-contain) */}
        <div
          className={cn(
            "relative z-10 mx-auto w-full",
            compactBanner ? "max-w-[1120px]" : "max-w-[1440px]"
          )}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={width}
            height={height}
            priority
            quality={90}
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="block h-auto w-full object-contain object-center"
          />
        </div>

        {/* Gentle restrained ambient particles (strictly reduced-motion safe) */}
        {!prefersReducedMotion ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {cfg.motes.map((m, idx) => (
              <span
                key={idx}
                className="animate-ambient-mote absolute h-1.5 w-1.5 rounded-full"
                style={{
                  left: m.left,
                  top: m.top,
                  backgroundColor: m.color,
                  boxShadow: `0 0 8px ${m.color}`,
                  ["--mote-dur" as string]: m.dur,
                  ["--mote-delay" as string]: m.delay,
                  ["--mote-x" as string]: m.x,
                }}
              />
            ))}
          </div>
        ) : null}

        {/* Clean metallic seam rule between artwork and content band */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 h-px w-full"
          style={{ background: cfg.topBorder }}
        />
      </div>

      {/* Heading & content band cleanly BELOW the artwork — zero text over character faces */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: cfg.contentWash }}
        />
        <Container className="relative z-10 py-10 sm:py-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
          >
            {children}
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
