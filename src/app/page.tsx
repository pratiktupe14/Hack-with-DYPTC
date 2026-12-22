import { PublicShell } from "@/components/layout/public-shell";
import { HomeHeroSection } from "@/components/home/hero-section";
import { CountdownStatsSection } from "@/components/home/countdown-stats-section";
import { MissionAboutSection } from "@/components/home/mission-about-section";
import { CompetitionFormatSection } from "@/components/home/competition-format-section";
import { TracksTimelineSection } from "@/components/home/tracks-timeline-section";
import { PrizePoolSection } from "@/components/home/prize-pool-section";
import { SponsorsPanelSection } from "@/components/home/sponsors-panel-section";
import { FacilitiesCareersSection } from "@/components/home/facilities-careers-section";
import { BeyondVenueSection } from "@/components/home/beyond-venue-section";
import { FaqSection } from "@/components/home/faq-section";

/**
 * Hack With DYPTC 2027 — Avengers Edition (Complete 16-Section Homepage)
 *
 * Sections 01–15 rendered below; Section 16 (shared Footer) is provided by PublicShell.
 * Note: "Registration Opening Soon", "Problem Statements Revealing Soon", and
 * locked mission cards are intentionally omitted from the homepage and live
 * exclusively on /register and /missions.
 */
export default function HomePage() {
  return (
    <PublicShell>
      {/* Section 01: Cinematic Hero */}
      <HomeHeroSection />
      {/* Section 02: Event Countdown */}
      <CountdownStatsSection />
      {/* Section 04: About The Hackathon */}
      <MissionAboutSection />
      {/* Section 05: Competition Format */}
      <CompetitionFormatSection />
      {/* Section 06: Technology Tracks & Section 07: Event Timeline */}
      <TracksTimelineSection />
      {/* Section 08: Prize Pool */}
      <PrizePoolSection />
      {/* Section 09: Sponsors & Partners & Section 10: Mentors & Judges */}
      <SponsorsPanelSection />
      {/* Section 11: Participant Facilities & Section 12: Career & Startup Opportunities */}
      <FacilitiesCareersSection />
      {/* Section 13: Beyond The Code & Section 14: Venue & Transportation */}
      <BeyondVenueSection />
      {/* Section 15: FAQ */}
      <FaqSection />
    </PublicShell>
  );
}
