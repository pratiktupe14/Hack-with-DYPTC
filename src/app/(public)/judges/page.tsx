import { CheckCircle2, Scale, ShieldCheck } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { EmptyState } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";

export default function JudgesPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Tactical Panel · War Machine Theme"
        title="Evaluation"
        accentWord="Judges"
        subtitle={`${EVENT_CONFIG.expectedMetrics.plannedJudges} Planned Judges`}
        description="A planned jury of 12 evaluators reviews online proposals and live Grand Finale demonstrations. Only confirmed judge profiles and affiliations are published."
        badgeText="Jury Pending Confirmation"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { icon: Scale, title: "Round 1 Screening", desc: "Online evaluation of proposed concepts, clarity, and feasibility." },
            { icon: ShieldCheck, title: "Technical Review", desc: "Agentic architecture depth, reliability, safety, and execution quality." },
            { icon: CheckCircle2, title: "Final Demonstration", desc: "Live pitch and working prototype assessment during Round 2." },
          ].map((item) => (
            <StaggerItem key={item.title} variant="card">
              <HolographicCard interactive className="h-full space-y-2.5 border-red-500/25 p-5">
                <item.icon className="h-5 w-5 text-red-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-platinum-white">{item.title}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="blur-sharp">
          <HolographicCard className="space-y-3 border-slate-400/25 p-6">
            <Badge variant="crimson">Confirmed Jury Roster</Badge>
            <p className="text-sm text-muted-foreground">
              Final scoring weights and confirmed judge biographies will appear here once finalized. Zero fabricated individuals or affiliations are shown.
            </p>
            <EmptyState
              title="12 judge profiles pending confirmation"
              description="Official evaluator profiles will be published after institutional approval."
            />
          </HolographicCard>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
