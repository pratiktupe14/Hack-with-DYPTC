import Link from "next/link";
import { ArrowRight, ExternalLink, Handshake } from "lucide-react";
import { CONFIRMED_SPONSORS } from "@/data/home";
import { SPONSOR_CATEGORIES } from "@/data/public-pages";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { GlowBorder } from "@/components/motion/glow-border";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { N8nLogo } from "@/components/shared/n8n-logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function SponsorsPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Quantum Alliance · Ant-Man Theme"
        title="Sponsors &"
        accentWord="Partners"
        subtitle="Verified Collaborations Only"
        description="Official sponsorship hierarchy for Hack With DYPTC 2027. Only formally confirmed partners are displayed—zero placeholder logos or unconfirmed relationships appear here."
        badgeText="Quantum Energy Tier"
        actions={
          <Button asChild variant="cinematic" size="lg">
            <Link href="/become-a-sponsor">
              Become a Sponsor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-12">
        {/* Confirmed In-Kind Sponsors */}
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Confirmed Non-Cash Partner"
            title="Confirmed In-Kind Sponsors"
            description="In-kind sponsors provide verified software subscriptions or resources directly to eligible participants and are kept separate from financial sponsorship tiers."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CONFIRMED_SPONSORS.map((sp) => (
              <ScrollReveal key={sp.id}>
              <a
                href={sp.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#FF6D5A]/45 bg-[#090B1A]/90 p-6 shadow-[0_0_36px_rgba(255,109,90,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6D5A]/85 hover:shadow-[0_0_48px_rgba(255,109,90,0.22)]"
              >
                <GlowBorder color="#FF6D5A" secondaryColor="#FFC96C" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#FF6D5A]/15 blur-3xl transition-opacity group-hover:opacity-100"
                />
                <div className="relative space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {sp.name.toLowerCase() === "n8n" ? (
                      <N8nLogo size="lg" />
                    ) : (
                      <h2 className="font-heading text-2xl font-bold text-platinum-white">
                        {sp.name}
                      </h2>
                    )}
                    <span className="rounded-full border border-[#FF6D5A]/45 bg-[#FF6D5A]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF8C7A]">
                      {sp.category}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Confirmed Benefit
                    </p>
                    <p className="font-heading text-base font-semibold text-platinum-white">
                      {sp.benefit}
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#FF9D8D]">
                  <span>{sp.website}</span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    Visit Site
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <SectionHeading
            eyebrow="Partnership Structure"
            title="Sponsorship Categories"
            description="Organizations may collaborate across financial, problem statement, technology, cloud, learning, community, and recruitment tiers."
          />

          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPONSOR_CATEGORIES.map((category, idx) => (
              <StaggerItem key={category} variant="card">
              <HolographicCard interactive className="flex h-full items-start justify-between gap-3 border-red-500/25 p-5">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-red-300">
                    Tier {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-base font-semibold text-platinum-white">
                    {category}
                  </h2>
                  <p className="text-xs text-muted-foreground">Awaiting confirmed partner</p>
                </div>
                <Handshake className="h-5 w-5 shrink-0 text-slate-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
              </HolographicCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <ScrollReveal variant="fade-up" delay={0.08}>
        <HolographicCard className="flex flex-col justify-between gap-4 border-red-500/35 p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <Badge variant="crimson">Partner With E-Cell DYPTC</Badge>
            <h3 className="font-heading text-lg font-semibold text-platinum-white">
              Interested in sponsoring a challenge or track?
            </h3>
            <p className="text-sm text-muted-foreground">
              Explore collaboration pathways and submit an inquiry via the partner page.
            </p>
          </div>
          <Button asChild variant="gold" className="shrink-0">
            <Link href="/become-a-sponsor">Become a Sponsor</Link>
          </Button>
        </HolographicCard>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
