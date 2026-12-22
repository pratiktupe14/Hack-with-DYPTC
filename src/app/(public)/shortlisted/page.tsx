"use client";

import { useState } from "react";
import { Crosshair } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StatusBadge } from "@/components/ui/status-badge";

const PUBLISHED_SHORTLIST: { id: string; name: string; college: string; state: string; status: "Shortlisted" | "Waitlisted" | "Confirmed" }[] = [];

export default function ShortlistedPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Target Selection · Hawkeye Theme"
        title="Shortlisted"
        accentWord="Teams"
        subtitle="Round 2 Campus Selection Ledger"
        description="Official shortlisting updates distinguishing shortlisted, waitlisted, and payment-confirmed teams. No synthetic teams are displayed publicly."
        badgeText="Announcement TBA"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-8">
        <ScrollReveal variant="scale">
          <HolographicCard className="flex flex-wrap items-center justify-between gap-4 border-purple-500/30 p-5">
          <div className="flex items-center gap-3">
            <Crosshair className="h-5 w-5 text-purple-300" aria-hidden="true" />
            <p className="text-sm text-platinum-white">
              Status categories prepared for publication:
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusBadge status="Shortlisted" />
            <StatusBadge status="Waitlisted" />
            <StatusBadge status="Confirmed" />
          </div>
          </HolographicCard>
        </ScrollReveal>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search by team ID, name, college, or state..."
          />
          <FilterBar
            activeValue={filter}
            onChange={setFilter}
            options={["All", "Shortlisted", "Waitlisted", "Confirmed"].map((s) => ({ value: s, label: s }))}
          />
        </div>

        {PUBLISHED_SHORTLIST.length === 0 ? (
          <EmptyState
            title="Shortlist results have not been announced."
            description="Official Round 2 selections will appear here after Round 1 evaluation is completed by E-Cell DYPTC."
          />
        ) : null}
      </CinematicSection>
    </PublicShell>
  );
}
