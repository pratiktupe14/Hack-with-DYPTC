import {
  AlertCircle,
  Bed,
  Bus,
  Cpu,
  Headphones,
  HeartPulse,
  Package,
  Shield,
  Utensils,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";
import { FULL_FACILITIES } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";

const ICON_MAP = {
  bus: Bus,
  utensils: Utensils,
  bed: Bed,
  wifi: Wifi,
  zap: Zap,
  cpu: Cpu,
  wrench: Wrench,
  "heart-pulse": HeartPulse,
  shield: Shield,
  headphones: Headphones,
  package: Package,
} as const;

export default function FacilitiesPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Field Systems · Rocket Raccoon Theme"
        title="Participant"
        accentWord="Facilities"
        subtitle="Planned Campus Amenities"
        description="Support systems planned for shortlisted teams during the 28-hour offline Grand Finale. Planned facilities remain subject to final campus confirmation."
        badgeText="No Hostel Accommodation"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-8">
        <ScrollReveal variant="slide-left">
          <div
            role="note"
            className="flex items-start gap-3 rounded-xl border border-fire-orange/50 bg-fire-orange/12 px-5 py-4 text-sm text-orange-100"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-fire-orange" aria-hidden="true" />
            <p>
              <strong className="font-heading text-platinum-white">
                Hostel accommodation is not available.
              </strong>{" "}
              Designated resting areas with mattresses are planned inside the venue for brief recharge breaks during the 28-hour event.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FULL_FACILITIES.map((item) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <StaggerItem key={item.id} variant="card">
                <HolographicCard interactive className="flex h-full items-start gap-4 border-fire-orange/25 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-0/85 text-fire-orange transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-heading text-sm font-semibold text-platinum-white">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </HolographicCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </CinematicSection>
    </PublicShell>
  );
}
