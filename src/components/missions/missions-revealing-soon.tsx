"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Building2,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lock,
  Shield,
  Sparkles,
  Sprout,
  Truck,
} from "lucide-react";
import { motion } from "framer-motion";
import { PROPOSED_DOMAINS, type ProposedDomainCard } from "@/data/missions";
import { EVENT_CONFIG } from "@/config/event";
import { CINEMATIC_EASE } from "@/lib/animations";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const DOMAIN_ICONS: Record<ProposedDomainCard["iconKey"], React.ComponentType<{ className?: string }>> = {
  bot: Bot,
  shield: Shield,
  "heart-pulse": HeartPulse,
  landmark: Landmark,
  sprout: Sprout,
  building: Building2,
  truck: Truck,
  "graduation-cap": GraduationCap,
  globe: Globe,
  sparkles: Sparkles,
};

export function MissionsRevealingSoon() {
  return (
    <div className="bg-[#080810]">
      <CinematicCharacterHero
        character="iron-man"
        image="/assets/images/characters/iron-man.webp"
        imageAlt="Iron Man combination artwork featuring Mark VII repulsor and armored flight"
        imageWidth={1920}
        imageHeight={1080}
        eyebrow="Hack With DYPTC 2027 · Armor Briefing"
        title="PROBLEM STATEMENTS"
        accentWord="REVEALING SOON"
        subtitle="Your Mission Awaits · Iron Man Theme"
        description="Industry challenges will be announced soon. Ten proposed challenge domains are previewed below — official briefs remain locked until published by E-Cell DYPTC."
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 10%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#38BDF8",
          secondary: "#FBBF24",
          accent: "#FBBF24",
          bg: "#080810",
          glow: "rgba(56, 189, 248, 0.36)",
        }}
        status={
          <Badge variant="gold">Release Date: {EVENT_CONFIG.dates.problemStatementRelease}</Badge>
        }
        buttons={
          <>
            <Button
              asChild
              size="lg"
              className="border border-[#FBBF24]/55 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow-[0_0_24px_rgba(185,28,28,0.4)] hover:brightness-110"
            >
              <Link href="/tracks">
                Explore Technology Tracks
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-[#38BDF8]/45 bg-[#080810]/70 backdrop-blur-md hover:border-[#38BDF8]"
            >
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </>
        }
      />

      <section className="relative py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 15% 15%, rgba(185,28,28,0.12), transparent 65%), radial-gradient(ellipse 50% 45% at 85% 65%, rgba(56,189,248,0.10), transparent 65%)",
          }}
        />
        <Container className="relative z-10 space-y-8">
          <SectionHeading
            eyebrow="Proposed Challenge Categories"
            title="10 Locked Mission Domains"
            description="Select any domain card to inspect its release status. These are proposed categories only — zero unpublished challenge content is exposed."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {PROPOSED_DOMAINS.map((domain, idx) => {
              const Icon = DOMAIN_ICONS[domain.iconKey];
              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25), ease: CINEMATIC_EASE }}
                >
                  <Link
                    href={`/missions/${domain.slug}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-platinum-white/12 bg-cosmic-black/72 p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-metallic-gold"
                    style={{ boxShadow: `inset 0 1px 0 ${domain.accentColor}66` }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-85"
                      style={{ backgroundColor: domain.accentColor }}
                    />
                    {/* Subtle hover scan line for encrypted locked domain cards */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(220px circle at 50% 0%, ${domain.accentColor}1E, transparent 70%)`,
                      }}
                    />
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground">
                          {domain.number}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-0/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          <Lock
                            className="animate-lock-breathe h-2.5 w-2.5"
                            style={{ color: domain.accentColor }}
                            aria-hidden="true"
                          />
                          Locked
                        </span>
                      </div>

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-surface-0/85 transition-transform duration-200 group-hover:scale-105"
                        style={{
                          color: domain.accentColor,
                          boxShadow: `0 0 24px -10px ${domain.accentColor}`,
                        }}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="font-heading text-sm font-semibold leading-snug text-platinum-white">
                          {domain.name}
                        </h2>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {domain.shortTagline}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
                      <span
                        className="font-mono text-[10px] uppercase tracking-wider"
                        style={{ color: domain.accentColor }}
                      >
                        Proposed Domain
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-platinum-white"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
      </Container>
    </section>
    </div>
  );
}
