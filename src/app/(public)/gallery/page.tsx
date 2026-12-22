"use client";

import { useState } from "react";
import { ImageIcon, Video } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/states";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function GalleryPage() {
  const [mediaType, setMediaType] = useState("photos");
  const [category, setCategory] = useState("All");

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Memory Lattice · Scarlet Witch Theme"
        title="Event"
        accentWord="Gallery"
        subtitle="Approved Event Archive"
        description="Official photography and video highlights will be curated here once approved event media is captured. No unrelated stock photographs are misrepresented as this hackathon."
        badgeText="Awaiting Media"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-8">
        <Tabs value={mediaType} onValueChange={setMediaType} className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <TabsList>
              <TabsTrigger value="photos">
                <ImageIcon className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Photo Gallery
              </TabsTrigger>
              <TabsTrigger value="videos">
                <Video className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Video Gallery
              </TabsTrigger>
            </TabsList>

            <FilterBar
              activeValue={category}
              onChange={setCategory}
              options={["All", "Campus", "Workshops", "Grand Finale", "Awards"].map((c) => ({
                value: c,
                label: c,
              }))}
            />
          </div>

          <TabsContent value="photos">
            <ScrollReveal variant="scale">
              <EmptyState
                title="No approved event photographs uploaded yet"
                description="Official photography and lightbox previews will appear here after Hack With DYPTC 2027 captures."
              />
            </ScrollReveal>
          </TabsContent>
          <TabsContent value="videos">
            <ScrollReveal variant="scale">
              <EmptyState
                title="No approved event videos uploaded yet"
                description="Recap reels and finalist showcase clips will be published here once approved."
              />
            </ScrollReveal>
          </TabsContent>
        </Tabs>
      </CinematicSection>
    </PublicShell>
  );
}
