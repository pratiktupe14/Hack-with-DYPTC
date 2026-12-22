"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMotionMode } from "@/components/providers/motion-provider";
import { CINEMATIC_EASE } from "@/config/animations";
import { CharacterEffects } from "@/components/motion/character-effects";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

export type CinematicCharacterId =
  | "iron-man"
  | "thor"
  | "hulk"
  | "doctor-doom"
  | "captain-america"
  | "spider-man"
  | "thanos";

export interface CharacterThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  glow: string;
}

export interface CinematicCharacterHeroProps {
  character: CinematicCharacterId;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  description?: string;
  status?: React.ReactNode;
  buttons?: React.ReactNode;
  metaItems?: React.ReactNode;
  themeColors: CharacterThemeColors;
  contentPosition?: "bottom-center" | "center" | "left" | "right";
  imagePosition?: string;
  mobilePosition?: string;
  overlayOpacity?: number;
  gradientDirection?: "bottom" | "left" | "right" | "radial";
  ambientEffect?: CinematicCharacterId;
  compact?: boolean;
  className?: string;
}

/**
 * True edge-to-edge full-width cinematic character hero (matching homepage Avengers hero).
 *
 * - Background image is completely detached from content containers: `inset-0 w-full h-full object-cover`.
 * - ZERO blurred sidebars, ZERO max-width boxes, ZERO left/right gaps at 2560px–360px.
 * - Localized readability scrim only where text sits; edges remain bright, sharp, and vivid.
 * - Runs staggered GPU-only entrance animations (0.00–1.40s) respecting prefers-reduced-motion.
 */
export function CinematicCharacterHero({
  character,
  image,
  imageAlt,
  imageWidth = 1920,
  imageHeight = 1080,
  eyebrow,
  title,
  accentWord,
  subtitle,
  description,
  status,
  buttons,
  metaItems,
  themeColors,
  contentPosition = "bottom-center",
  imagePosition = "center 16%",
  mobilePosition = "center 12%",
  overlayOpacity = 0.2,
  gradientDirection = "bottom",
  ambientEffect,
  compact = false,
  className,
}: CinematicCharacterHeroProps) {
  const { isReduced } = useMotionMode();
  const effect = ambientEffect ?? character;

  const isLeft = contentPosition === "left";
  const isRight = contentPosition === "right";
  const isCenter = contentPosition === "center";
  const isBottom = contentPosition === "bottom-center";
  const isNearSquare = imageWidth / Math.max(imageHeight, 1) < 1.3;

  // Localized readability scrim (NO heavy dark side bars!)
  const desktopScrim =
    gradientDirection === "left"
      ? `linear-gradient(90deg, ${themeColors.bg}EA 0%, ${themeColors.bg}BD 32%, ${themeColors.bg}40 54%, transparent 74%), linear-gradient(180deg, ${themeColors.bg}99 0%, transparent 16%, transparent 76%, ${themeColors.bg} 100%)`
      : gradientDirection === "right"
        ? `linear-gradient(270deg, ${themeColors.bg}EA 0%, ${themeColors.bg}BD 32%, ${themeColors.bg}40 54%, transparent 74%), linear-gradient(180deg, ${themeColors.bg}99 0%, transparent 16%, transparent 76%, ${themeColors.bg} 100%)`
        : gradientDirection === "radial"
          ? `radial-gradient(ellipse 52% 52% at 50% 54%, ${themeColors.bg}CC 0%, ${themeColors.bg}66 54%, transparent 90%), linear-gradient(180deg, ${themeColors.bg}99 0%, transparent 16%, transparent 76%, ${themeColors.bg} 100%)`
          : `linear-gradient(180deg, ${themeColors.bg}9E 0%, ${themeColors.bg}12 13%, rgba(0,0,0,0) 46%, ${themeColors.bg}8F 68%, ${themeColors.bg}E6 88%, ${themeColors.bg} 100%)`;

  const reveal = (delay: number, y = 14) =>
    isReduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: CINEMATIC_EASE },
        };

  return (
    <section
      className={cn(
        "relative isolate flex w-full flex-col overflow-hidden pt-[72px] md:block md:pt-0",
        compact
          ? "md:min-h-[78svh] lg:min-h-[84svh]"
          : "md:min-h-[90svh] lg:min-h-[94svh] xl:min-h-[96svh]",
        className
      )}
      style={{ backgroundColor: themeColors.bg }}
    >
      {/* Mobile edge-to-edge full-width artwork band (0px side gaps, zero cropping of faces) */}
      <div
        className={cn(
          "relative w-full overflow-hidden md:hidden",
          isNearSquare ? "aspect-[4/3]" : "aspect-[16/9]"
        )}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          quality={88}
          sizes="100vw"
          className="h-full w-full object-cover"
          style={{ objectPosition: mobilePosition }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
          style={{
            background: `linear-gradient(180deg, transparent 0%, ${themeColors.bg}C8 65%, ${themeColors.bg} 100%)`,
          }}
        />
      </div>

      {/* Desktop TRUE edge-to-edge full-bleed background artwork (NO max-w, NO blurred sidebars, NO borders) */}
      <motion.div
        aria-hidden="true"
        initial={isReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        data-testid="hero-bg-layer"
        className="pointer-events-none absolute inset-0 hidden w-full overflow-hidden md:block"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="h-full w-full object-cover"
          style={{ objectPosition: imagePosition }}
        />

        {/* Restrained character-colored atmospheric tint (never darkens edges heavily) */}
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            opacity: Math.min(Math.max(overlayOpacity, 0.1), 0.32),
            background: `radial-gradient(ellipse 55% 48% at 22% 38%, ${themeColors.primary}, transparent 68%), radial-gradient(ellipse 50% 45% at 78% 42%, ${themeColors.secondary}, transparent 70%)`,
          }}
        />

        {/* Character-specific GPU-only ambient FX (0.20–0.80s fade-in, respects motion mode) */}
        <motion.div
          initial={isReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="absolute inset-0 overflow-hidden"
        >
          <CharacterEffects themeId={effect} />
        </motion.div>

        {/* Localized readability scrim ONLY where text sits — sides stay crisp & full-bleed */}
        <div className="absolute inset-0" style={{ background: desktopScrim }} />
      </motion.div>

      <span className="sr-only" data-hero-dims={`${imageWidth}x${imageHeight}`} />

      {/* Overlaid Hero Content container (kept cleanly inside max-width, completely independent of background) */}
      <div
        className={cn(
          "relative z-10 -mt-5 w-full pb-10 md:mt-0 md:flex md:w-full md:pt-[72px]",
          compact
            ? "md:min-h-[78svh] lg:min-h-[84svh]"
            : "md:min-h-[90svh] lg:min-h-[94svh] xl:min-h-[96svh]",
          isBottom
            ? "md:items-end md:pb-12"
            : "md:items-center md:pb-16"
        )}
      >
        <Container className="w-full">
          <div
            className={cn(
              "flex flex-col gap-3 sm:gap-4",
              isLeft && "max-w-2xl items-start text-left",
              isRight && "ml-auto max-w-2xl items-start text-left md:items-end md:text-right",
              (isCenter || isBottom) && "mx-auto max-w-4xl items-center text-center"
            )}
          >
            {eyebrow ? (
              <motion.div
                {...reveal(0.35, 10)}
                className={cn(
                  "flex items-center gap-2 sm:gap-3",
                  isRight && "md:flex-row-reverse"
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-px w-4 shrink-0 sm:w-9"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${themeColors.primary})`,
                  }}
                />
                <span
                  className="font-mono text-[9.5px] font-semibold tracking-[0.2em] uppercase sm:text-[11px] sm:tracking-[0.28em]"
                  style={{
                    color: themeColors.accent,
                    textShadow: "0 2px 12px rgba(0,0,0,0.92)",
                  }}
                >
                  {eyebrow}
                </span>
                {isCenter || isBottom ? (
                  <span
                    aria-hidden="true"
                    className="h-px w-4 shrink-0 sm:w-9"
                    style={{
                      background: `linear-gradient(90deg, ${themeColors.secondary}, transparent)`,
                    }}
                  />
                ) : null}
              </motion.div>
            ) : null}

            <motion.h1
              {...reveal(0.5, 16)}
              className="font-display font-black leading-[1.0] tracking-[0.04em] uppercase"
              style={{
                fontSize: compact
                  ? "clamp(1.8rem, 4.4vw, 3.35rem)"
                  : "clamp(2.0rem, 5.4vw, 4.45rem)",
                filter: `drop-shadow(0 6px 26px ${themeColors.bg})`,
              }}
            >
              <span
                className={cn(
                  "bg-clip-text text-transparent",
                  !isReduced && "animate-hero-sweep"
                )}
                style={{
                  backgroundImage: `linear-gradient(110deg, #FFFFFF 0%, #E2E8F0 36%, ${themeColors.accent} 52%, #FFFFFF 68%, #D8DCE8 100%)`,
                }}
              >
                {title}
              </span>
              {accentWord ? (
                <>
                  {" "}
                  <span
                    className="inline-block"
                    style={{
                      color: themeColors.primary,
                      textShadow: `0 0 28px ${themeColors.glow}, 0 4px 18px ${themeColors.bg}`,
                    }}
                  >
                    {accentWord}
                  </span>
                </>
              ) : null}
            </motion.h1>

            {subtitle ? (
              <motion.p
                {...reveal(0.75, 12)}
                className="font-heading text-xs font-bold tracking-[0.22em] uppercase sm:text-base sm:tracking-[0.26em]"
                style={{
                  color: themeColors.secondary,
                  textShadow: `0 2px 16px ${themeColors.bg}`,
                }}
              >
                {subtitle}
              </motion.p>
            ) : null}

            {description ? (
              <motion.p
                {...reveal(0.85, 12)}
                className={cn(
                  "text-xs leading-relaxed text-[#E2E8F0]/92 sm:text-sm md:text-[15px]",
                  isCenter || isBottom ? "max-w-2xl" : "max-w-xl"
                )}
                style={{ textShadow: `0 2px 14px ${themeColors.bg}` }}
              >
                {description}
              </motion.p>
            ) : null}

            {metaItems ? (
              <motion.div
                {...reveal(0.92, 10)}
                className={cn(
                  "flex flex-wrap items-center gap-2.5 pt-0.5",
                  (isCenter || isBottom) && "justify-center"
                )}
              >
                {metaItems}
              </motion.div>
            ) : null}

            {status ? (
              <motion.div
                {...reveal(0.98, 10)}
                className={cn(
                  "flex flex-wrap items-center gap-2",
                  (isCenter || isBottom) && "justify-center"
                )}
              >
                {status}
              </motion.div>
            ) : null}

            {buttons ? (
              <motion.div
                {...reveal(1.05, 10)}
                className={cn(
                  "flex w-full flex-col items-stretch gap-2.5 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3",
                  (isCenter || isBottom) && "sm:justify-center"
                )}
              >
                {buttons}
              </motion.div>
            ) : null}
          </div>
        </Container>
      </div>

      {/* Subtle bottom horizon hairline transitioning cleanly into content below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${themeColors.primary}AA 30%, ${themeColors.accent}AA 50%, ${themeColors.secondary}AA 70%, transparent 100%)`,
        }}
      />
    </section>
  );
}
