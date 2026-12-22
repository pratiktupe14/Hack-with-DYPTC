"use client";

import { useMemo, useState } from "react";
import { Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { SCHEDULE_ITEMS } from "@/data/public-pages";
import { CINEMATIC_EASE } from "@/config/animations";
import { PublicShell } from "@/components/layout/public-shell";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = ["All", "Logistics", "Meals", "Ceremony", "Technical", "Hacking", "Mentorship", "Evaluation", "Community"];

export default function SchedulePage() {
  const [day, setDay] = useState("day1");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCHEDULE_ITEMS.filter((item) => {
      const okDay = item.day === day;
      const okCat = category === "All" || item.category === category;
      const okQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q);
      return okDay && okCat && okQuery;
    });
  }, [day, category, query]);

  return (
    <PublicShell>
      <CinematicCharacterHero
        character="thor"
        image="/assets/images/characters/thor.webp"
        imageAlt="Thor combination artwork featuring Mjolnir, lightning eyes, and Stormbreaker"
        imageWidth={1920}
        imageHeight={1080}
        eyebrow="Hack With DYPTC 2027 · Storm Protocol"
        title="EVENT"
        accentWord="SCHEDULE"
        subtitle="19–20 February 2027 · 28-Hour Agenda"
        description="Planned two-day run-of-show for the Offline Grand Finale. Exact clock timings remain TBA until officially approved by E-Cell DYPTC."
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 8%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#00BFFF",
          secondary: "#FBBF24",
          accent: "#67E8F9",
          bg: "#050B18",
          glow: "rgba(0, 191, 255, 0.38)",
        }}
        status={
          <Badge className="border-[#00BFFF]/50 bg-[#00BFFF]/15 text-[#67E8F9] backdrop-blur-sm">
            Timings TBA
          </Badge>
        }
      />

      <CinematicSection backdrop="subtle" className="border-b border-border bg-[#050B18] space-y-6">
        <Tabs value={day} onValueChange={setDay} className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <TabsList>
              <TabsTrigger value="day1">Day 1 · 19 Feb 2027</TabsTrigger>
              <TabsTrigger value="day2">Day 2 · 20 Feb 2027</TabsTrigger>
            </TabsList>
            <SearchBar value={query} onChange={setQuery} placeholder="Search agenda item..." />
          </div>

          <FilterBar
            activeValue={category}
            onChange={setCategory}
            options={CATEGORIES.map((c) => ({ value: c, label: c }))}
          />

          <TabsContent value={day} className="mt-0 space-y-3">
            {filtered.length === 0 ? (
              <EmptyState
                title="No matching schedule entries"
                description="Try clearing your search term or switching activity categories."
                actionLabel="Reset Filters"
                onAction={() => {
                  setCategory("All");
                  setQuery("");
                }}
              />
            ) : (
              filtered.map((item, idx) => (
                <motion.div
                  key={`${day}-${item.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.22), ease: CINEMATIC_EASE }}
                  className="flex flex-col gap-3 rounded-xl border border-[#00BFFF]/25 bg-[#071329]/85 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#67E8F9]/60 hover:shadow-[0_10px_28px_-14px_rgba(0,191,255,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00BFFF]/40 bg-[#00BFFF]/12 text-[#67E8F9]">
                      <Zap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-heading text-base font-semibold text-platinum-white">
                          {item.title}
                        </h2>
                        <Badge variant="blue">{item.category}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.note}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface-0/80 px-3 py-1.5 font-mono text-xs text-metallic-gold">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.time}
                  </div>
                </motion.div>
              ))
            )}
          </TabsContent>
        </Tabs>
      </CinematicSection>
    </PublicShell>
  );
}
