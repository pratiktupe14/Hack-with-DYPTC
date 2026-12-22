"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { PublicShell } from "./public-shell";
import { useCharacterTheme } from "@/components/providers/character-theme-provider";
import { CinematicHero } from "@/components/cinematic/cinematic-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/components/shared/page-transition";

export interface RouteScaffoldProps {
  title: string;
  routeLabel: string;
  plannedPhase: string;
  summary: string;
  note?: string;
}

/**
 * Temporary Phase 02 development route scaffold used to verify navigation,
 * active route highlighting, character theme switching, and 3D fallbacks
 * without claiming final page content is complete.
 */
export function RouteScaffold({
  title,
  routeLabel,
  plannedPhase,
  summary,
  note,
}: RouteScaffoldProps) {
  const { theme, assetEntry, dualCharacter } = useCharacterTheme();

  return (
    <PublicShell>
      <PageTransition>
        <CinematicHero
          eyebrow={`Phase 02 Route Scaffold · ${routeLabel}`}
          title={title}
          subtitle={
            dualCharacter.enabled
              ? `${dualCharacter.primary} & ${dualCharacter.secondary} · ${theme.title}`
              : `${theme.characterName} · ${theme.title}`
          }
          description={summary}
          badgeText={plannedPhase}
          actions={
            <>
              <Button asChild variant="cinematic" size="lg">
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/preview/design-system">
                  Inspect Design System
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </>
          }
        />

        <CinematicSection backdrop="subtle">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <HolographicCard>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Active Theme Token Set
              </p>
              <p className="mt-2 font-heading text-lg font-semibold text-platinum-white">
                {theme.id}
              </p>
              <div className="mt-4 flex items-center gap-2">
                {[theme.primaryColor, theme.secondaryColor, theme.tertiaryColor].map(
                  (hex) => (
                    <span key={hex} className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                      <span
                        className="h-4 w-4 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                      />
                      {hex}
                    </span>
                  )
                )}
              </div>
            </HolographicCard>

            <HolographicCard>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Animation Concept
              </p>
              <p className="mt-2 text-sm leading-relaxed text-platinum-white/90">
                {theme.animationConcept}
              </p>
              <p className="mt-3 font-mono text-[10px] text-muted-foreground">
                Preset: <span className="text-platinum-white">{theme.environmentPreset}</span>
              </p>
            </HolographicCard>

            <HolographicCard>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Asset Registry Status
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--theme-accent-tertiary)]" />
                <Badge variant="orange">GLB: {assetEntry.status}</Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {assetEntry.licensing.notes}
              </p>
            </HolographicCard>
          </div>

          {note ? (
            <div className="mt-6 rounded-xl border border-border bg-surface-1/75 px-5 py-4 text-sm text-muted-foreground">
              {note}
            </div>
          ) : null}
        </CinematicSection>
      </PageTransition>
    </PublicShell>
  );
}
