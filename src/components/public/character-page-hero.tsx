"use client";

import { useCharacterTheme } from "@/components/providers/character-theme-provider";
import { THEME_ENVIRONMENTS } from "@/config/environments";
import { CharacterScene } from "@/scenes/core/character-scene";
import { EnvironmentBackdrop } from "@/components/cinematic/environment-backdrop";
import { CharacterEffects } from "@/components/motion/character-effects";
import { HeroEntrance } from "@/components/motion/hero-entrance";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface CharacterPageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  description: string;
  badgeText?: string;
  actions?: React.ReactNode;
  motifOverlay?: React.ReactNode;
  customVisual?: React.ReactNode;
  compact?: boolean;
  className?: string;
}

/**
 * Full-bleed widescreen cinematic page hero.
 * Uses each character theme's original non-character environment matte painting
 * enhanced with restrained GPU-only character ambient FX and staggered entrances.
 */
export function CharacterPageHero({
  eyebrow,
  title,
  accentWord,
  subtitle,
  description,
  badgeText,
  actions,
  motifOverlay,
  customVisual,
  compact = false,
  className,
}: CharacterPageHeroProps) {
  const { theme, assetEntry, dualCharacter } = useCharacterTheme();
  const environment = THEME_ENVIRONMENTS[theme.id];
  const hasApprovedAsset = Boolean(
    assetEntry.approvedModelPath || assetEntry.approvedFallbackImagePath
  );

  return (
    <section
      className={cn(
        "relative flex items-center overflow-hidden border-b border-border pt-28 pb-16 sm:pt-32 sm:pb-20",
        compact ? "min-h-[340px]" : "min-h-[460px] sm:min-h-[520px]",
        className
      )}
    >
      <EnvironmentBackdrop
        environment={environment}
        accentColor={theme.primaryColor}
        secondaryColor={theme.secondaryColor}
        priority
        scrim={dualCharacter.enabled ? "centered" : "hero"}
      />
      <CharacterEffects themeId={theme.id} />
      {motifOverlay}

      {/* Single responsive edge-to-edge approved character layer (zero duplicate downloads) */}
      {!customVisual && hasApprovedAsset ? (
        <div className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[56%]">
          <CharacterScene theme={theme} assetEntry={assetEntry} layout="responsive-hero" showCaption={false} />
        </div>
      ) : null}

      <Container className="relative z-10">
        <div
          className={cn(
            "space-y-4",
            customVisual ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-12" : "max-w-3xl"
          )}
        >
          <div className={cn("space-y-4", customVisual && "lg:col-span-7")}>
            <HeroEntrance stage="eyebrow" delay={0.18}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-px w-6"
                  style={{ backgroundColor: theme.tertiaryColor }}
                />
                <span
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.26em]"
                  style={{ color: theme.tertiaryColor }}
                >
                  {eyebrow}
                </span>
                {badgeText ? <Badge variant="theme">{badgeText}</Badge> : null}
              </div>
            </HeroEntrance>

            <HeroEntrance stage="title" delay={0.28}>
              <h1 className="font-display text-3xl leading-[1.05] font-black tracking-tight text-platinum-white sm:text-5xl xl:text-[3.6rem]">
                {title}{" "}
                {accentWord ? (
                  <span style={{ color: theme.primaryColor }}>{accentWord}</span>
                ) : null}
              </h1>
            </HeroEntrance>

            {subtitle ? (
              <HeroEntrance stage="subtitle" delay={0.38}>
                <p className="font-heading text-base font-semibold tracking-[0.16em] text-platinum-white/88 uppercase sm:text-lg">
                  {subtitle}
                </p>
              </HeroEntrance>
            ) : null}

            <HeroEntrance stage="description" delay={0.46}>
              <p className="max-w-2xl text-sm leading-relaxed text-platinum-white/75 sm:text-base">
                {description}
              </p>
            </HeroEntrance>

            {actions ? (
              <HeroEntrance stage="buttons" delay={0.56}>
                <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>
              </HeroEntrance>
            ) : null}
          </div>

          {customVisual ? (
            <HeroEntrance stage="meta" delay={0.42} className="lg:col-span-5">
              {customVisual}
            </HeroEntrance>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
