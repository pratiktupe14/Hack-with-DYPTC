import { ArrowRight, CheckCircle2, Globe, MapPin } from "lucide-react";
import { COMPETITION_ROUNDS } from "@/data/home";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { ScrollLineDraw } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";

export function CompetitionFormatSection() {
  return (
    <CinematicSection id="format" backdrop="subtle" className="border-b border-border">
      <SectionHeading
        eyebrow="Competition Format"
        title="TWO ROUNDS. ONE MISSION."
        description="A structured two-stage journey taking shortlisted teams from remote ideation to an intensive 28-hour on-campus Grand Finale."
        align="center"
      />

      <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
        {/* Progressively drawn connecting line between Round 1 & Round 2 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-12 left-12 z-10 hidden -translate-y-1/2 lg:block"
        >
          <ScrollLineDraw origin="center" color="#FFC96C" />
        </div>

        {/* Desktop connecting energy arrow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <ScrollReveal variant="scale" delay={0.2}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-metallic-gold/55 bg-cosmic-black shadow-[0_0_20px_rgba(255,201,108,0.3)]">
              <ArrowRight className="h-4 w-4 text-metallic-gold" />
            </div>
          </ScrollReveal>
        </div>

        {COMPETITION_ROUNDS.map((round, index) => {
          const Icon = index === 0 ? Globe : MapPin;
          return (
            <ScrollReveal
              key={round.id}
              variant={index === 0 ? "slide-left" : "slide-right"}
              delay={index * 0.1}
            >
              <HolographicCard interactive className="flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Badge variant={index === 0 ? "default" : "orange"}>
                      {round.badge}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {round.meta}
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-0/80 transition-transform duration-200 group-hover:scale-110"
                      style={{ color: round.accent }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-platinum-white">
                        {round.title}
                      </h3>
                      <p className="mt-1 font-heading text-sm text-metallic-gold">
                        {round.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 border-t border-border pt-5">
                    {round.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-platinum-white/90">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: round.accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HolographicCard>
            </ScrollReveal>
          );
        })}
      </div>
    </CinematicSection>
  );
}
