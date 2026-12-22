"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Cpu, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TIMELINE_STAGES, TRACK_PREVIEWS } from "@/data/home";
import { CINEMATIC_EASE } from "@/config/animations";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import {
  StaggerContainer,
  StaggerItem,
  TimelineProgress,
} from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TracksTimelineSection() {
  const [activeStageId, setActiveStageId] = useState(TIMELINE_STAGES[6].id);
  const timelineRailRef = useRef<HTMLDivElement>(null);
  const activeStage =
    TIMELINE_STAGES.find((stage) => stage.id === activeStageId) ?? TIMELINE_STAGES[0];

  return (
    <>
      {/* Section 06 — Technology Tracks */}
      <CinematicSection id="tracks" backdrop="cosmic" className="border-b border-border">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Technology Tracks"
            title="Agentic AI Challenge Pillars"
            description="Proposed engineering focus areas for building autonomous, tool-using, reliable AI applications."
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/tracks">
              Explore Tracks
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK_PREVIEWS.map((track) => (
            <StaggerItem key={track.id} variant="card">
              <HolographicCard interactive className="flex h-full flex-col justify-between p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-metallic-gold">
                      {track.code}
                    </span>
                    <Cpu className="h-4 w-4 text-cosmic-purple transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-platinum-white">
                    {track.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {track.focus}
                  </p>
                </div>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up" delay={0.12}>
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-surface-1/70 px-4 py-3 text-xs text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
            <p>
              Optional sponsor-led technology tracks will be published only after official partner confirmation. No partner rewards or API credits are confirmed or guaranteed.
            </p>
          </div>
        </ScrollReveal>
      </CinematicSection>

      {/* Section 07 — Interactive Event Timeline */}
      <CinematicSection id="timeline" backdrop="subtle" className="border-b border-border">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Event Timeline"
            title="Mission Progression"
            description="Select any energy node to inspect each stage. Dates not yet finalized remain explicitly marked TBA."
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/timeline">
              View Full Timeline
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Scroll-drawn horizontal line + alternating node reveals */}
        <div ref={timelineRailRef} className="relative mt-10">
          <TimelineProgress
            orientation="horizontal"
            targetRef={timelineRailRef}
            className="hidden lg:block"
          />
          <StaggerContainer
            stagger={0.06}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
          >
            {TIMELINE_STAGES.map((stage, idx) => {
              const isActive = stage.id === activeStage.id;
              return (
                <StaggerItem
                  key={stage.id}
                  variant={idx % 2 === 0 ? "fade-up" : "scale"}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative flex h-full w-full cursor-pointer flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-metallic-gold",
                      isActive
                        ? "border-metallic-gold/65 bg-surface-2/90 shadow-[0_0_24px_-10px_rgba(255,201,108,0.5)]"
                        : "border-border bg-surface-1/60 hover:border-platinum-white/25 hover:bg-surface-2/60"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-200",
                        stage.status === "confirmed"
                          ? "border-metallic-gold bg-metallic-gold/20 text-metallic-gold shadow-[0_0_14px_rgba(255,201,108,0.35)]"
                          : isActive
                            ? "scale-105 border-cosmic-purple bg-cosmic-purple/25 text-platinum-white"
                            : "border-border bg-surface-0 text-muted-foreground"
                      )}
                    >
                      {stage.step}
                    </span>
                    <span className="font-heading text-[11px] font-semibold leading-tight text-platinum-white">
                      {stage.title}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {stage.dateLabel}
                    </span>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        <HolographicCard className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: CINEMATIC_EASE }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-metallic-gold">
                    Stage {activeStage.step}
                  </span>
                  <Badge variant={activeStage.status === "confirmed" ? "gold" : "neutral"}>
                    {activeStage.status === "confirmed" ? "Scheduled" : "Date TBA"}
                  </Badge>
                </div>
                <h3 className="font-display text-xl font-bold text-platinum-white">
                  {activeStage.title}
                </h3>
                <p className="max-w-2xl text-sm text-muted-foreground">
                  {activeStage.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface-0/80 px-4 py-2.5 font-mono text-xs text-platinum-white">
                <CalendarDays className="h-4 w-4 text-fire-orange" aria-hidden="true" />
                {activeStage.dateLabel}
              </div>
            </motion.div>
          </AnimatePresence>
        </HolographicCard>
      </CinematicSection>
    </>
  );
}
