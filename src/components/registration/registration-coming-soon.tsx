"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { Container } from "@/components/shared/container";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function RegistrationComingSoon() {
  return (
    <div className="bg-[#060818]">
      <CinematicCharacterHero
        character="spider-man"
        image="/assets/images/characters/spider-man-hero.webp"
        imageAlt="Spider-Man artwork with mechanical arms over night skyline"
        imageWidth={1968}
        imageHeight={1860}
        eyebrow="Hack With DYPTC 2027 · Web Protocol"
        title="REGISTRATION"
        accentWord="OPENING SOON"
        subtitle="Get Ready To Assemble Your Team"
        description={`${EVENT_CONFIG.name} · ${EVENT_CONFIG.grandFinaleDateLabel} · ${EVENT_CONFIG.durationHours}-Hour National-Level Agentic AI Hackathon.`}
        contentPosition="left"
        gradientDirection="left"
        imagePosition="50% 20%"
        mobilePosition="50% 14%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#DC2626",
          secondary: "#38BDF8",
          accent: "#CBD5E1",
          bg: "#060818",
          glow: "rgba(220, 38, 38, 0.34)",
        }}
        metaItems={
          <>
            <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-[#060818]/75 px-3.5 py-2 text-xs backdrop-blur-sm sm:text-sm">
              <CalendarDays className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
              <span>Opening Date: <strong className="text-platinum-white">TBA</strong></span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-blue-500/40 bg-[#060818]/75 px-3.5 py-2 text-xs backdrop-blur-sm sm:text-sm">
              <Clock className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span>Team Size: <strong className="text-platinum-white">{EVENT_CONFIG.fees.teamSizeLabel}</strong></span>
            </div>
          </>
        }
        status={
          <Badge variant="crimson" className="gap-1.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-300" />
            Registration Status · Pending Opening
          </Badge>
        }
        buttons={
          <>
            <Button
              asChild
              size="lg"
              className="border border-red-400/50 bg-gradient-to-r from-[#DC2626] to-[#1D4ED8] text-white shadow-[0_0_24px_rgba(220,38,38,0.32)] hover:brightness-110"
            >
              <Link href="/rules">
                View Rules
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="bg-[#0B1228]/85 backdrop-blur-sm">
              <Link href="/#mission">Explore Event</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/25 bg-[#060818]/70 backdrop-blur-sm">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </>
        }
      />

      {/* Competition format, fees & eligibility overview cleanly below the hero */}
      <section className="relative border-t border-white/10 py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <ScrollReveal>
            <HolographicCard interactive className="h-full space-y-3 border-red-500/25 bg-cosmic-black/70">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-red-400">
                Competition Format
              </p>
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                Two-Round Qualification
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span><strong className="text-platinum-white">Round 1:</strong> Online Preliminary proposal &amp; PPT screening.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span><strong className="text-platinum-white">Round 2:</strong> 28-hour Offline Grand Finale on 19–20 February 2027.</span>
                </li>
              </ul>
            </HolographicCard>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
            <HolographicCard interactive className="h-full space-y-3 border-blue-500/25 bg-cosmic-black/70">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-400">
                Proposed Fee Structure
              </p>
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                Transparent Stage Fees
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>Online registration: <strong className="text-platinum-white">{EVENT_CONFIG.fees.onlineLabel}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  <span>Offline Grand Finale: <strong className="text-platinum-white">{EVENT_CONFIG.fees.offlineLabel}</strong></span>
                </li>
              </ul>
            </HolographicCard>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
            <HolographicCard interactive className="h-full space-y-3 bg-cosmic-black/70">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-platinum-white/80">
                Eligibility &amp; Notices
              </p>
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                Pending Final Confirmation
              </h2>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-metallic-gold" aria-hidden="true" />
                <p>
                  Official eligibility criteria, exact team size limits, and opening dates will be published here once confirmed by E-Cell DYPTC. No advance sign-ups or email alerts are collected on this page yet.
                </p>
              </div>
            </HolographicCard>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
