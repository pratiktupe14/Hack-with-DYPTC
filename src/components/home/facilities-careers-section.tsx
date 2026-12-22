import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Bed,
  Briefcase,
  Bus,
  Cpu,
  Headphones,
  HeartPulse,
  Package,
  Utensils,
  Wifi,
  Zap,
} from "lucide-react";
import { CAREER_OPPORTUNITIES, PLANNED_FACILITIES } from "@/data/home";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const FACILITY_ICONS = {
  bus: Bus,
  utensils: Utensils,
  bed: Bed,
  wifi: Wifi,
  zap: Zap,
  cpu: Cpu,
  "heart-pulse": HeartPulse,
  headphones: Headphones,
  package: Package,
} as const;

export function FacilitiesCareersSection() {
  return (
    <>
      {/* Section 11 — Participant Facilities */}
      <CinematicSection id="facilities" backdrop="subtle" className="border-b border-border">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Campus Readiness"
            title="Planned Participant Facilities"
            description="Support systems planned for shortlisted teams during the 28-hour offline Grand Finale."
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/facilities">
              View Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLANNED_FACILITIES.map((item) => {
            const Icon = FACILITY_ICONS[item.iconKey];
            return (
              <StaggerItem key={item.id} variant="card">
                <HolographicCard interactive className="flex h-full items-start gap-3.5 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-0/85 text-fire-orange transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-platinum-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </HolographicCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <ScrollReveal variant="slide-left" delay={0.1}>
        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded-xl border border-fire-orange/45 bg-fire-orange/10 px-4 py-3.5 text-sm text-orange-100"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-fire-orange" aria-hidden="true" />
          <p>
            <strong className="font-heading text-platinum-white">
              Hostel accommodation is not available.
            </strong>{" "}
            Designated resting areas are planned on campus for brief breaks during the 28-hour Grand Finale.
          </p>
        </div>
        </ScrollReveal>
      </CinematicSection>

      {/* Section 12 — Career & Startup Opportunities */}
      <CinematicSection id="careers" backdrop="cosmic" className="border-b border-border">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Career & Startup Ecosystem"
            title="Opportunities Beyond The Trophy"
            description="Exposure and mentorship pathways around the hackathon. Internships, placements, and funding are not guaranteed."
          />
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/careers">
              Career Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CAREER_OPPORTUNITIES.map((item) => (
            <StaggerItem key={item.title} variant="scale">
              <HolographicCard interactive className="flex h-full flex-col gap-2.5 p-5">
                <Briefcase className="h-4 w-4 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h3 className="font-heading text-sm font-semibold text-platinum-white">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </CinematicSection>
    </>
  );
}
