"use client";

import { useMemo, useState } from "react";
import { FAQ_CATEGORIES, FULL_FAQ_ITEMS } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_FAQ_ITEMS.filter((item) => {
      const okCat = category === "All" || item.cat === category;
      const okQ =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [query, category]);

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Query Core · Vision Theme"
        title="Frequently Asked"
        accentWord="Questions"
        subtitle="Approved Knowledge Index"
        description="Search answers across all event categories—grounded strictly in approved Hack With DYPTC 2027 information."
        badgeText="12 Categories"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-6">
        <SearchBar value={query} onChange={setQuery} placeholder="Search any question..." className="max-w-xl" />
        <FilterBar
          activeValue={category}
          onChange={setCategory}
          options={FAQ_CATEGORIES.map((c) => ({ value: c, label: c }))}
        />

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching FAQ entries"
            description="Try a different keyword or select All categories."
            actionLabel="Reset Filters"
            onAction={() => {
              setQuery("");
              setCategory("All");
            }}
          />
        ) : (
          <ScrollReveal variant="blur-sharp">
          <div className="rounded-2xl border border-border bg-surface-1/80 px-5 py-2 sm:px-7">
            <Accordion key={category} type="single" collapsible defaultValue={filtered[0]?.id}>
              {filtered.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>
                    <span className="flex flex-wrap items-center gap-2.5 text-left">
                      <Badge variant="blue" className="text-[9px]">{item.cat}</Badge>
                      <span>{item.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          </ScrollReveal>
        )}
      </CinematicSection>
    </PublicShell>
  );
}
