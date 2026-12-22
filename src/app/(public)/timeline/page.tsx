"use client";

import { useRef, useState } from "react";
import { CalendarDays, Check, Clock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TIMELINE_STAGES } from "@/data/home";
import { CINEMATIC_EASE } from "@/config/animations";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { TimelineProgress } from "@/components/motion/scroll-primitives";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function TimelinePage() {
  const [selectedId, setSelectedId] = useState(TIMELINE_STAGES[6].id);
  const railRef = useRef<HTMLDivElement>(null);
  const active = TIMELINE_STAGES.find((s) => s.id === selectedId) ?? TIMELINE_STAGES[0];

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Temporal Gate · Doctor Strange Theme"
        title="Event"
        accentWord="Timeline"
        subtitle="Chronological Mission Progression"
        description="Track every planned stage of Hack With DYPTC 2027. Unapproved dates remain explicitly marked TBA—no speculative progress is displayed."
        badgeText="Grand Finale: 19–20 Feb 2027"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Scroll-scrubbed vertical portal rail */}
          <div ref={railRef} className="relative space-y-3 lg:col-span-7">
            <TimelineProgress orientation="vertical" targetRef={railRef} />
            {TIMELINE_STAGES.map((stage, idx) => {
              const isSelected = stage.id === active.id;
              const stateLabel =
                stage.status === "confirmed" ? "Scheduled" : "Upcoming · TBA";
              return (
                <ScrollReveal
                  key={stage.id}
                  variant={idx % 2 === 0 ? "slide-left" : "slide-right"}
                  delay={Math.min(idx * 0.04, 0.24)}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(stage.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "relative flex w-full cursor-pointer items-start gap-4 rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-metallic-gold",
                      isSelected
                        ? "border-metallic-gold/60 bg-surface-2/90 shadow-[0_0_24px_-10px_rgba(255,201,108,0.45)]"
                        : "border-border bg-surface-1/70 hover:border-fire-orange/45"
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-200",
                        stage.status === "confirmed"
                          ? "border-metallic-gold bg-metallic-gold/25 text-metallic-gold shadow-[0_0_16px_rgba(255,201,108,0.35)]"
                          : isSelected
                            ? "scale-105 border-fire-orange bg-fire-orange/20 text-orange-200 shadow-[0_0_14px_rgba(255,140,50,0.32)]"
                            : "border-border bg-surface-0 text-muted-foreground"
                      )}
                    >
                      {stage.status === "confirmed" ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        stage.step
                      )}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-heading text-sm font-semibold text-platinum-white sm:text-base">
                          {stage.title}
                        </h2>
                        <span className="font-mono text-xs text-metallic-gold">{stage.dateLabel}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{stage.description}</p>
                      <Badge variant={stage.status === "confirmed" ? "gold" : "neutral"} className="mt-1">
                        {stateLabel}
                      </Badge>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal variant="scale" delay={0.1}>
              <HolographicCard className="sticky top-24 border-fire-orange/40 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: CINEMATIC_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant={active.status === "confirmed" ? "gold" : "orange"}>
                        Stage {active.step}
                      </Badge>
                      <Clock className="h-4 w-4 text-fire-orange" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-metallic">
                      {active.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {active.description}
                    </p>
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-0/80 px-4 py-3 font-mono text-xs text-platinum-white">
                      <CalendarDays className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                      {active.dateLabel}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </HolographicCard>
            </ScrollReveal>
          </div>
        </div>
      </CinematicSection>
    </PublicShell>
  );
}
