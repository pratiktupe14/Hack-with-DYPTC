"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";
import type { DetailedMissionItem } from "@/data/mock/missions-published";
import { useUIStore } from "@/stores/ui-store";
import { Container } from "@/components/shared/container";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IronManBackdrop } from "./iron-man-backdrop";

export interface MissionsPublishedViewProps {
  missions: DetailedMissionItem[];
  detailBasePath: string;
  isPreviewMode?: boolean;
}

export function MissionsPublishedView({
  missions,
  detailBasePath,
  isPreviewMode = false,
}: MissionsPublishedViewProps) {
  const showToast = useUIStore((s) => s.showToast);
  const [query, setQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState("all");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const domains = useMemo(
    () => ["all", ...new Set(missions.map((m) => m.domain))],
    [missions]
  );
  const industries = useMemo(
    () => ["all", ...new Set(missions.map((m) => m.industryPartner))],
    [missions]
  );
  const tags = useMemo(
    () => ["all", ...new Set(missions.flatMap((m) => m.techTags))],
    [missions]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return missions.filter((m) => {
      const okDomain = domainFilter === "all" || m.domain === domainFilter;
      const okIndustry = industryFilter === "all" || m.industryPartner === industryFilter;
      const okTag = tagFilter === "all" || m.techTags.includes(tagFilter);
      const okQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.techTags.some((t) => t.toLowerCase().includes(q));
      return okDomain && okIndustry && okTag && okQuery;
    });
  }, [missions, query, domainFilter, industryFilter, tagFilter]);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      <IronManBackdrop />

      <Container className="relative z-10 space-y-10">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">Published View Template</Badge>
            {isPreviewMode ? (
              <Badge variant="orange">Synthetic Demo Data — Not Official</Badge>
            ) : null}
          </div>
          <h1 className="font-display text-3xl font-black tracking-tight text-metallic sm:text-5xl">
            Mission Directory
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {isPreviewMode
              ? "Isolated development preview demonstrating search, domain/industry/tag filters, mission details, and demo selection using clearly labeled synthetic records."
              : "Browse officially published challenge statements."}
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface-1/80 p-5 backdrop-blur-md">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search mission code, title, or technology tag..."
            className="max-w-xl"
          />

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Domain Filter
            </p>
            <FilterBar
              activeValue={domainFilter}
              onChange={setDomainFilter}
              options={domains.map((d) => ({ value: d, label: d === "all" ? "All Domains" : d }))}
            />
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Industry Partner Filter
            </p>
            <FilterBar
              activeValue={industryFilter}
              onChange={setIndustryFilter}
              options={industries.map((ind) => ({
                value: ind,
                label: ind === "all" ? "All Partners" : ind,
              }))}
            />
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Technology Tags
            </p>
            <FilterBar
              activeValue={tagFilter}
              onChange={setTagFilter}
              options={tags.map((t) => ({ value: t, label: t === "all" ? "All Tags" : t }))}
            />
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <EmptyState
            title="No matching missions"
            description="Adjust your search query or clear filters to view available entries."
            actionLabel="Clear Filters"
            onAction={() => {
              setQuery("");
              setDomainFilter("all");
              setIndustryFilter("all");
              setTagFilter("all");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((mission) => {
              const isSelected = selectedId === mission.id;
              return (
                <HolographicCard
                  key={mission.id}
                  className="flex h-full flex-col justify-between gap-5 border-metallic-gold/25 p-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-metallic-gold">
                        {mission.code}
                      </span>
                      <Badge variant="neutral">{mission.domain}</Badge>
                    </div>
                    <h2 className="font-heading text-base font-semibold leading-snug text-platinum-white">
                      {mission.title}
                    </h2>
                    <p className="text-xs text-sky-300/90">{mission.industryPartner}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {mission.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {mission.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface-0/80 px-2 py-0.5 font-mono text-[10px] text-platinum-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                    <Button asChild variant="secondary" size="sm">
                      <Link href={`${detailBasePath}/${mission.id}`}>
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        View Details
                      </Link>
                    </Button>
                    {mission.pdfUrl ? (
                      <Button asChild variant="outline" size="sm">
                        <a href={mission.pdfUrl} download>
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Download PDF
                        </a>
                      </Button>
                    ) : null}
                    <Button
                      type="button"
                      variant={isSelected ? "gold" : "outline"}
                      size="sm"
                      onClick={() => {
                        setSelectedId(mission.id);
                        showToast({
                          title: "Demo selection only",
                          description: `${mission.code} highlighted locally. Not an official application.`,
                        });
                      }}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Selected (Demo)
                        </>
                      ) : (
                        <>
                          Select Mission
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </HolographicCard>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
