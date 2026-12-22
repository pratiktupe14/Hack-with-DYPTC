import Link from "next/link";
import { ArrowRight, ExternalLink, Scale, Users } from "lucide-react";
import {
  APPROVED_JUDGES,
  APPROVED_MENTORS,
  CONFIRMED_SPONSORS,
} from "@/data/home";
import { EVENT_CONFIG } from "@/config/event";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { GlowBorder } from "@/components/motion/glow-border";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { N8nLogo } from "@/components/shared/n8n-logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function SponsorsPanelSection() {
  return (
    <>
      {/* Section 09 — Sponsors & Partners */}
      <CinematicSection id="sponsors" backdrop="subtle" className="border-b border-border">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Sponsors & Partners"
            title="Build With The Next Wave Of AI Builders"
            description="Only officially confirmed sponsors are displayed on this platform. Partner announcements will appear here once finalized by E-Cell DYPTC."
          />
          <Button asChild variant="cinematic" className="w-fit shrink-0">
            <Link href="/become-a-sponsor">
              Become a Sponsor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {CONFIRMED_SPONSORS.length > 0 ? (
          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONFIRMED_SPONSORS.map((sponsor) => (
              <StaggerItem key={sponsor.id} variant="scale">
              <a
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#FF6D5A]/45 bg-[#090B1A]/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6D5A]/80 hover:shadow-[0_0_36px_rgba(255,109,90,0.18)]"
              >
                <GlowBorder color="#FF6D5A" secondaryColor="#FFC96C" />
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    {sponsor.name.toLowerCase() === "n8n" ? (
                      <N8nLogo size="md" />
                    ) : (
                      <p className="font-heading text-lg font-bold text-platinum-white">
                        {sponsor.name}
                      </p>
                    )}
                    <span className="rounded-full border border-[#FF6D5A]/40 bg-[#FF6D5A]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF8C7A]">
                      {sponsor.category}
                    </span>
                  </div>
                  <p className="text-sm text-platinum-white/80">{sponsor.benefit}</p>
                </div>
                <div className="flex items-center justify-between pt-2 text-xs font-mono text-[#FF9D8D]">
                  <span>{sponsor.website.replace("https://", "")}</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </a>
              </StaggerItem>
            ))}
            <StaggerItem variant="card">
            <HolographicCard interactive className="flex h-full flex-col justify-between gap-4 p-6">
              <div className="space-y-2">
                <Badge variant="neutral">Additional Tiers Open</Badge>
                <h3 className="font-heading text-base font-semibold text-platinum-white">
                  Collaborate on tracks, prizes, or workshops
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Only formally confirmed partners appear publicly. Financial and track partnerships remain open for inquiry.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="w-fit">
                <Link href="/sponsors">View Sponsor Page</Link>
              </Button>
            </HolographicCard>
            </StaggerItem>
          </StaggerContainer>
        ) : null}
      </CinematicSection>

      {/* Section 10 — Mentors & Judges */}
      <CinematicSection id="panels" backdrop="cosmic" className="border-b border-border">
        <SectionHeading
          eyebrow="Mentorship & Evaluation"
          title="Planned Technical Mentors & Jury"
          description="Only approved profiles and photographs are published. Planned panel counts are shown below while invitations are finalized."
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScrollReveal>
            <HolographicCard className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="blue">Planned Panel</Badge>
                  <Users className="h-5 w-5 text-electric-blue" aria-hidden="true" />
                </div>
                <p className="font-display text-4xl font-extrabold text-metallic">
                  {EVENT_CONFIG.expectedMetrics.plannedMentors}
                </p>
                <h3 className="font-heading text-lg font-semibold text-platinum-white">
                  Planned Technical Mentors
                </h3>
                <p className="text-sm text-muted-foreground">
                  {APPROVED_MENTORS.length > 0
                    ? `${APPROVED_MENTORS.length} confirmed mentor profiles published.`
                    : "Verified mentor profiles will be published once confirmed by E-Cell DYPTC. Zero placeholder identities shown."}
                </p>
              </div>
              <Button asChild variant="outline" className="w-fit">
                <Link href="/mentors">
                  Mentors Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </HolographicCard>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <HolographicCard className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">Planned Panel</Badge>
                  <Scale className="h-5 w-5 text-metallic-gold" aria-hidden="true" />
                </div>
                <p className="font-display text-4xl font-extrabold text-metallic">
                  {EVENT_CONFIG.expectedMetrics.plannedJudges}
                </p>
                <h3 className="font-heading text-lg font-semibold text-platinum-white">
                  Planned Judges
                </h3>
                <p className="text-sm text-muted-foreground">
                  {APPROVED_JUDGES.length > 0
                    ? `${APPROVED_JUDGES.length} confirmed judge profiles published.`
                    : "Verified jury profiles and credentials will appear once confirmed. Zero fictitious names displayed."}
                </p>
              </div>
              <Button asChild variant="outline" className="w-fit">
                <Link href="/judges">
                  Judges Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </HolographicCard>
          </ScrollReveal>
        </div>
      </CinematicSection>
    </>
  );
}
