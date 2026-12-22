"use client";

import Link from "next/link";
import { ArrowRight, Bus, CalendarClock, Flame, Shield, Sparkles, Trophy, Users, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { CINEMATIC_EASE } from "@/lib/animations";
import { PublicShell } from "@/components/layout/public-shell";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ENERGY_STONES = [
  { color: "#7851D7", label: "Power" },
  { color: "#2563EB", label: "Space" },
  { color: "#DC2626", label: "Reality" },
  { color: "#FF8C32", label: "Soul" },
  { color: "#FFC96C", label: "Mind" },
  { color: "#CBD5E1", label: "Steel" },
];

export default function FinalePage() {
  return (
    <PublicShell>
      {/* Full-width cinematic Doctor Doom hero with overlaid heading keeping masks & hoods clear */}
      <CinematicCharacterHero
        character="doctor-doom"
        image="/assets/images/characters/doctor-doom.webp"
        imageAlt="Doctor Doom combination artwork featuring mystic emerald sigils, masked armor, and hooded profile"
        imageWidth={1920}
        imageHeight={1080}
        eyebrow="Hack With DYPTC 2027 · Final Showdown"
        title="THE GRAND"
        accentWord="FINALE"
        subtitle="Thanos & Doctor Doom · Final Showdown"
        description={`${EVENT_CONFIG.grandFinaleDateLabel} · ${EVENT_CONFIG.durationHours}-Hour National-Level Agentic AI Hackathon · Approximately ${EVENT_CONFIG.expectedMetrics.offlineParticipants} expected shortlisted participants at ${EVENT_CONFIG.institution}.`}
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 8%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#00FF88",
          secondary: "#D4AF37",
          accent: "#CBD5E1",
          bg: "#020604",
          glow: "rgba(0, 255, 136, 0.34)",
        }}
        status={
          <>
            <Badge className="border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37] backdrop-blur-sm">
              Thanos · Cosmic Purple / Gold
            </Badge>
            <Badge className="border-[#00FF88]/50 bg-[#064E3B]/70 text-[#00FF88] backdrop-blur-sm">
              Doctor Doom · Mystic Emerald
            </Badge>
          </>
        }
        buttons={
          <>
            <Button
              asChild
              size="lg"
              className="border border-[#00FF88]/55 bg-gradient-to-r from-[#064E3B] to-[#043927] text-white shadow-[0_0_24px_rgba(0,255,136,0.28)] hover:border-[#00FF88]"
            >
              <Link href="/schedule">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                View Schedule
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-[#CBD5E1]/35 bg-[#020604]/70 backdrop-blur-md hover:border-[#D4AF37]">
              <Link href="/rules">
                <Shield className="h-4 w-4" aria-hidden="true" />
                View Rules
              </Link>
            </Button>
          </>
        }
      />

      {/* Showdown Pairing & Energy Stones cleanly below hero artwork */}
      <CinematicSection backdrop="dual" className="relative border-b border-[#00FF88]/20 bg-[#020604] space-y-12">
        <div className="relative space-y-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="animate-symbol-spin pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
            fill="none"
          >
            <circle cx="200" cy="200" r="185" stroke="#00FF88" strokeWidth="1" strokeDasharray="6 8" />
            <circle cx="200" cy="200" r="145" stroke="#D4AF37" strokeWidth="1" />
            <polygon points="200,22 354,289 46,289" stroke="#CBD5E1" strokeWidth="0.75" />
          </svg>

          <div className="relative mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
            >
              <HolographicCard className="h-full space-y-2 border-[#D4AF37]/40 bg-[#04100B]/75 p-6 text-left">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                  Cosmic Titan Pairing · Artwork Pending
                </p>
                <h2 className="font-display text-2xl font-bold text-platinum-white">Thanos</h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1]/80">
                  Royal gold cosmic energy and final-round showdown intensity awaiting standalone approved artwork.
                </p>
              </HolographicCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
            >
              <HolographicCard className="h-full space-y-2 border-[#00FF88]/45 bg-[#04100B]/75 p-6 text-left sm:text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF88]">
                  Mystic Armor · HD Artwork Integrated
                </p>
                <h2 className="font-display text-2xl font-bold text-platinum-white">Doctor Doom</h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1]/80">
                  Obsidian shadows, brushed metallic silver armor, mystic emerald sorcery, and precision tactical command.
                </p>
              </HolographicCard>
            </motion.div>
          </div>

          <div className="relative flex flex-wrap items-center justify-center gap-3">
            {ENERGY_STONES.map((stone) => (
              <span
                key={stone.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/25 bg-[#020604]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-platinum-white/95"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: stone.color,
                    boxShadow: `0 0 10px ${stone.color}`,
                  }}
                />
                {stone.label}
              </span>
            ))}
          </div>
        </div>
        <SectionHeading
          eyebrow="Offline Campus Showdown"
          title="Grand Finale Briefing"
          description="Shortlisted teams only. Proposed offline registration fee: ₹1,600 per shortlisted team."
          align="center"
        />

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, title: "~500 Participants", desc: "Expected shortlisted finalists on campus." },
            { icon: Sparkles, title: "Mentorship & Evals", desc: "Structured checkpoints with planned mentors & jury." },
            { icon: Flame, title: "Cultural Activities", desc: "Optional community night subject to campus approval." },
            { icon: Trophy, title: "Live Demos & Awards", desc: "Final demonstrations and proposed ₹1,20,000 cash pool." },
          ].map((item) => (
            <StaggerItem key={item.title} variant="card">
              <HolographicCard interactive className="h-full space-y-2.5 border-metallic-gold/30 p-5">
                <item.icon className="h-5 w-5 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h3 className="font-heading text-base font-semibold text-platinum-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal variant="fade-up" delay={0.08}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="cinematic" size="lg">
            <Link href="/schedule">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              Schedule
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/travel">
              <Bus className="h-4 w-4" aria-hidden="true" />
              Transportation
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/facilities">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Facilities
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/rules">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Rules
            </Link>
          </Button>
        </div>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
