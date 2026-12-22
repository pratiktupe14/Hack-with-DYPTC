import Link from "next/link";
import { ArrowRight, Cpu, Info } from "lucide-react";
import { TECH_TRACK_CATEGORIES } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function TracksPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Synthetic Mind · Vision Theme"
        title="Technology"
        accentWord="Tracks"
        subtitle="Optional Challenge Focus Areas"
        description="Explore the proposed Agentic AI technology capabilities around which optional partner-led tracks may be structured once confirmed."
        badgeText="AI Core Index"
        actions={
          <Button asChild variant="cinematic">
            <Link href="/become-a-sponsor">
              Propose a Track
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <CinematicSection backdrop="cosmic" className="border-b border-border space-y-10">
        <ScrollReveal variant="fade-up">
          <div className="flex items-start gap-3 rounded-xl border border-fuchsia-500/35 bg-fuchsia-500/10 px-4 py-3.5 text-sm text-fuchsia-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-300" aria-hidden="true" />
            <p>
              Only officially confirmed track partnerships are published on this site. Unconfirmed sponsor track collaborations, software credit values, and non-cash reward packages remain unpublished until formally approved.
            </p>
          </div>
        </ScrollReveal>

        <SectionHeading
          eyebrow="Capability Pillars"
          title="Proposed Optional Track Areas"
          description="Software subscriptions, API credits, and platform prizes—if announced later—are tracked separately from the proposed ₹1,20,000 direct cash prize pool."
        />

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_TRACK_CATEGORIES.map((track) => (
            <StaggerItem key={track.id} variant="card">
              <HolographicCard interactive className="h-full space-y-3 border-fuchsia-500/25 p-6">
                <div className="flex items-center justify-between">
                  <Badge variant="default">Optional Track</Badge>
                  <Cpu className="h-4 w-4 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-lg font-semibold text-platinum-white">{track.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{track.summary}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="scale" delay={0.08}>
          <HolographicCard className="flex flex-col justify-between gap-4 border-metallic-gold/30 p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h3 className="font-heading text-base font-semibold text-platinum-white">
                Confirmed Sponsored Tracks
              </h3>
              <p className="text-sm text-muted-foreground">
                Zero confirmed partner-sponsored tracks are published yet. Official partner tracks will appear here once finalized.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/prizes">View Cash Prize Pool</Link>
            </Button>
          </HolographicCard>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
