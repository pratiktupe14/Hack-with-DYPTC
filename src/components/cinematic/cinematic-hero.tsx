"use client";

import { useCharacterTheme } from "@/components/providers/character-theme-provider";
import { THEME_ENVIRONMENTS } from "@/config/environments";
import { CharacterScene } from "@/scenes/core/character-scene";
import { EnvironmentBackdrop } from "./environment-backdrop";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { MetallicHeading } from "./metallic-heading";
import { cn } from "@/lib/utils";

export interface CinematicHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  badgeText?: string;
  actions?: React.ReactNode;
  footerMeta?: React.ReactNode;
  className?: string;
}

export function CinematicHero({
  eyebrow,
  title,
  subtitle,
  description,
  badgeText,
  actions,
  footerMeta,
  className,
}: CinematicHeroProps) {
  const { theme, assetEntry, dualCharacter } = useCharacterTheme();
  const hasApprovedAsset = Boolean(
    assetEntry.approvedModelPath || assetEntry.approvedFallbackImagePath
  );

  return (
    <section
      className={cn(
        "relative flex min-h-[480px] items-center overflow-hidden border-b border-border pt-24 pb-16 sm:min-h-[540px] sm:pt-28 sm:pb-20",
        className
      )}
    >
      <EnvironmentBackdrop
        environment={THEME_ENVIRONMENTS[theme.id]}
        accentColor={theme.primaryColor}
        secondaryColor={theme.secondaryColor}
        priority
        scrim={dualCharacter.enabled ? "centered" : "hero"}
      />

      {hasApprovedAsset ? (
        <>
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block">
            <CharacterScene theme={theme} assetEntry={assetEntry} layout="desktop-right" showCaption={false} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] lg:hidden">
            <CharacterScene theme={theme} assetEntry={assetEntry} layout="mobile-ambient" forceFallback showCaption={false} />
          </div>
        </>
      ) : null}

      <Container className="relative z-10">
        <div className="max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            {eyebrow ? (
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--theme-accent-tertiary)]">
                {eyebrow}
              </span>
            ) : null}
            {badgeText ? <Badge variant="theme">{badgeText}</Badge> : null}
          </div>

          <MetallicHeading as="h1" size="hero" variant="theme">
            {title}
          </MetallicHeading>

          {subtitle ? (
            <p className="font-heading text-lg font-semibold tracking-wider text-platinum-white/90 uppercase sm:text-xl">
              {subtitle}
            </p>
          ) : null}

          {description ? (
            <p className="max-w-2xl text-sm leading-relaxed text-platinum-white/75 sm:text-base">
              {description}
            </p>
          ) : null}

          {actions ? <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div> : null}
          {footerMeta ? <div className="pt-2">{footerMeta}</div> : null}
        </div>
      </Container>
    </section>
  );
}
