"use client";

import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { CountdownTimer } from "@/components/cinematic/countdown-timer";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";

export function CountdownStatsSection() {
  return (
    <CinematicSection
      id="countdown"
      backdrop="subtle"
      className="border-b border-border bg-gradient-to-b from-[#050610] via-[#080A20]/90 to-[#050610] py-10 sm:py-12"
    >
      <ScrollReveal variant="scale">
        <CountdownTimer className="mx-auto max-w-4xl" />
      </ScrollReveal>
    </CinematicSection>
  );
}
