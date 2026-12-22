import Link from "next/link";
import { ArrowRight, Bot, Briefcase, Compass, Rocket } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { MISSION_PILLARS } from "@/data/home";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { ScrollLineDraw, StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const PILLAR_ICONS = {
  bot: Bot,
  briefcase: Briefcase,
  rocket: Rocket,
  compass: Compass,
} as const;

export function MissionAboutSection() {
  return (
    <CinematicSection id="mission" backdrop="cosmic" className="border-b border-border">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <ScrollReveal variant="slide-left" className="space-y-6 lg:col-span-5">
          <SectionHeading
            eyebrow="About The Hackathon"
            title="THE MISSION BEGINS"
            description={`${EVENT_CONFIG.name} brings student builders together for a national-level ${EVENT_CONFIG.theme} challenge focused on autonomous problem solving, industry relevance, and entrepreneurial execution.`}
          />

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Hosted by <span className="text-platinum-white">{EVENT_CONFIG.organizer}</span> at{" "}
            <span className="text-platinum-white">{EVENT_CONFIG.institution}</span>, this 28-hour sprint pairs real-world problem discovery with structured technical mentorship so teams move from concept to functional autonomous agent prototypes.
          </p>

          <ScrollLineDraw color="#FFC96C" className="max-w-xs" />

          <div className="border-l-2 border-metallic-gold/65 pl-4">
            <p className="font-mono text-[10px] tracking-[0.26em] text-metallic-gold uppercase">
              Execution Mantra
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-[0.14em] text-platinum-white">
              Plan · Reason · Act · Verify
            </p>
          </div>

          <Button asChild variant="outline">
            <Link href="/about">
              Read Full Mission Brief
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {MISSION_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            return (
              <StaggerItem key={pillar.title} variant="card">
                <HolographicCard interactive className="flex h-full flex-col gap-3 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-metallic-gold/30 bg-surface-0/80 text-metallic-gold transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-platinum-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </HolographicCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </CinematicSection>
  );
}
