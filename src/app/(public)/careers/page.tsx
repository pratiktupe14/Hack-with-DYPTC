import { Briefcase, Compass, Info, Rocket, Users } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { EmptyState } from "@/components/shared/states";

const PILLARS = [
  { icon: Users, title: "Industry Networking", desc: "Connect with practitioners and ecosystem guests during campus sessions." },
  { icon: Briefcase, title: "Internship & Career Pathways", desc: "Visibility for standout builders where verified partners participate (not guaranteed)." },
  { icon: Rocket, title: "Startup Showcases", desc: "Present functional prototypes in an innovation-first environment." },
  { icon: Compass, title: "Mentorship & Potential Incubation", desc: "Explore future E-Cell DYPTC entrepreneurship support where applicable." },
];

export default function CareersPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Innovation Lab · Shuri Theme"
        title="Career"
        accentWord="Opportunities"
        subtitle="Ecosystem & Venture Pathways"
        description="Explore networking, entrepreneurship, and potential recruitment pathways around Hack With DYPTC 2027. Only verified opportunities are published."
        badgeText="Verified Listings Only"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <ScrollReveal variant="fade-up">
          <div className="flex items-start gap-3 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-3.5 text-sm text-cyan-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <p>
              Participation does <strong>not</strong> guarantee internships, placements, incubation, or funding. Verified partner openings will appear here only if formally confirmed.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <StaggerItem key={item.title} variant="scale">
              <HolographicCard interactive className="h-full space-y-2.5 border-purple-500/25 p-5">
                <item.icon className="h-5 w-5 text-cyan-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-platinum-white">{item.title}</h2>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up">
          <EmptyState
            title="No verified career or internship openings published yet"
            description="Confirmed recruitment partner roles will be listed here when approved."
          />
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
