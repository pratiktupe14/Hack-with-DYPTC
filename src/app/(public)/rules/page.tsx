"use client";

import { useMemo, useState } from "react";
import { Shield } from "lucide-react";
import { RULEBOOK_SECTIONS } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { Badge } from "@/components/ui/badge";

export default function RulesPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RULEBOOK_SECTIONS.filter((sec) => {
      const okStatus = statusFilter === "All" || sec.status === statusFilter;
      const okQuery =
        !q ||
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q);
      return okStatus && okQuery;
    });
  }, [query, statusFilter]);

  return (
    <PublicShell>
      <CinematicCharacterHero
        character="captain-america"
        image="/assets/images/characters/captain-america-hero.webp"
        imageAlt="Captain America triptych artwork featuring shield stances"
        imageWidth={2000}
        imageHeight={1125}
        eyebrow="Hack With DYPTC 2027 · Field Code"
        title="RULES &"
        accentWord="GUIDELINES"
        subtitle="Draft Competition Rulebook · Captain America Theme"
        description="Searchable index of Hack With DYPTC 2027 rules and guidelines. Unapproved policies (including final team size limits) remain explicitly marked Pending."
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 8%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#2563EB",
          secondary: "#DC2626",
          accent: "#CBD5E1",
          bg: "#060917",
          glow: "rgba(37, 99, 235, 0.36)",
        }}
        status={
          <Badge className="border-[#2563EB]/50 bg-[#2563EB]/18 text-[#CBD5E1] backdrop-blur-sm">
            Draft / Pending Approval
          </Badge>
        }
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SearchBar value={query} onChange={setQuery} placeholder="Search rulebook topic..." />
          <FilterBar
            activeValue={statusFilter}
            onChange={setStatusFilter}
            options={["All", "Draft", "Pending"].map((s) => ({ value: s, label: s }))}
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching rulebook sections"
            description="Adjust your search query or clear the status filter."
            actionLabel="Reset Search"
            onAction={() => {
              setQuery("");
              setStatusFilter("All");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((sec, idx) => (
              <ScrollReveal
                key={sec.id}
                variant={idx % 2 === 0 ? "slide-left" : "slide-right"}
                delay={Math.min(idx * 0.03, 0.2)}
              >
                <HolographicCard interactive className="h-full space-y-3 border-blue-500/25 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-red-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Article {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <Badge variant={sec.status === "Pending" ? "orange" : "blue"}>
                      {sec.status}
                    </Badge>
                  </div>
                  <h2 className="font-heading text-base font-semibold text-platinum-white">
                    {sec.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{sec.summary}</p>
                </HolographicCard>
              </ScrollReveal>
            ))}
          </div>
        )}
      </CinematicSection>
    </PublicShell>
  );
}
