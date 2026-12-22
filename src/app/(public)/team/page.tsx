import { Users } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { ORGANIZING_DEPARTMENTS } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { EmptyState } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";

export default function TeamPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Flight Crew · Falcon Theme"
        title="Organizing"
        accentWord="Team"
        subtitle={`~${EVENT_CONFIG.expectedMetrics.plannedStudentOrganizers} Student Organizers · 3–4 Faculty Coordinators Planned`}
        description="Student-led teams across E-Cell DYPTC coordinating technical infrastructure, hospitality, sponsorships, logistics, safety, and operations."
        badgeText="Roster Pending Approval"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIZING_DEPARTMENTS.map((dept) => (
            <StaggerItem key={dept.id} variant="card">
              <HolographicCard interactive className="h-full space-y-2 border-red-500/20 p-5">
                <div className="flex items-center justify-between gap-2">
                  <Users className="h-4 w-4 text-red-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <Badge variant="neutral">{dept.planned}</Badge>
                </div>
                <h2 className="font-heading text-base font-semibold text-platinum-white">{dept.name}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">{dept.note}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up">
          <EmptyState
            title="Confirmed member names & photos pending"
            description="Only approved faculty coordinator and student organizer profiles will be published here."
          />
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
