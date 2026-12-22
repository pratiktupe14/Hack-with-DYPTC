import { Compass, Cpu, MessageSquare } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { EmptyState } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";

export default function MentorsPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Advisory Lab · Professor Hulk Theme"
        title="Technical"
        accentWord="Mentors"
        subtitle={`${EVENT_CONFIG.expectedMetrics.plannedMentors} Planned Technical Mentors`}
        description="Structured mentorship checkpoints guide shortlisted teams from problem framing to working Agentic AI demonstrations. Confirmed profiles will be published once finalized."
        badgeText="Panel Pending Confirmation"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { icon: Cpu, title: "Architecture Reviews", desc: "Agent loops, tool invocation safety, latency, and evaluation design." },
            { icon: Compass, title: "Product Guidance", desc: "Scope discipline, real-world usability, and demo storytelling." },
            { icon: MessageSquare, title: "Scheduled Checkpoints", desc: "Structured office-hour mentoring slots planned during the 28-hour sprint." },
          ].map((item) => (
            <StaggerItem key={item.title} variant="card">
              <HolographicCard interactive className="h-full space-y-2.5 border-cyan-500/25 p-5">
                <item.icon className="h-5 w-5 text-cyan-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-platinum-white">{item.title}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="blur-sharp">
          <HolographicCard className="space-y-3 border-emerald-500/20 p-6">
            <Badge variant="blue">Confirmed Mentor Roster</Badge>
            <p className="text-sm text-muted-foreground">
              Profile slots support verified photograph, name, designation, organization, expertise, and LinkedIn URL. Zero fictitious mentor profiles are displayed.
            </p>
            <EmptyState
              title="8 mentor profiles pending official confirmation"
              description="Verified mentors will be listed here once E-Cell DYPTC completes confirmations."
            />
          </HolographicCard>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
