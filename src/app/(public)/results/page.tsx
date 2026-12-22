"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, ShieldCheck, Trophy } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { AnimatedCounter } from "@/components/cinematic/animated-counter";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ResultsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Victory Hall · Avengers Ensemble Theme"
        title="Results &"
        accentWord="Winners"
        subtitle="Official Championship Ledger"
        description="Award categories, winning project showcases, and certificate verification entry point. Zero fictitious winners or certificates are published."
        badgeText="Awaiting Finale Verdict"
        actions={
          <Button asChild variant="outline">
            <Link href="/verify/pending">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Certificate Verification
            </Link>
          </Button>
        }
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_CONFIG.prizePool.tiers.map((tier, idx) => (
            <StaggerItem key={tier.id} variant="scale">
              <HolographicCard interactive className="h-full space-y-2 border-metallic-gold/30 p-5 text-center">
                {idx === 0 ? (
                  <Trophy className="mx-auto h-6 w-6 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                ) : (
                  <Award className="mx-auto h-6 w-6 text-blue-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                )}
                <Badge variant="gold">{tier.rankLabel}</Badge>
                <h2 className="font-heading text-base font-semibold text-platinum-white">{tier.title}</h2>
                <p className="font-display text-xl font-bold text-metallic">
                  <AnimatedCounter value={tier.amountINR} prefix="₹" durationMs={900 + idx * 100} />
                </p>
                <p className="font-mono text-[10px] uppercase text-muted-foreground">Winner Pending</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SearchBar value={query} onChange={setQuery} placeholder="Search winners once announced..." />
          <FilterBar
            activeValue={category}
            onChange={setCategory}
            options={["All", "1st Place", "2nd Place", "3rd Place", "Best Innovation"].map((c) => ({ value: c, label: c }))}
          />
        </div>

        <EmptyState
          title="Results have not been announced."
          description="Official winning teams, project summaries, and verified certificates will be published after Grand Finale judging concludes."
        />
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
