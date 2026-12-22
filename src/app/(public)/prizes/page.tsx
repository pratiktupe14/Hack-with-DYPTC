import { Award, CheckCircle2, Clock, ExternalLink, Sparkles, Trophy, Users } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { formatINR } from "@/lib/utils";
import { PublicShell } from "@/components/layout/public-shell";
import { CinematicCharacterHero } from "@/components/public/cinematic-character-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { AnimatedCounter } from "@/components/cinematic/animated-counter";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { GlowBorder } from "@/components/motion/glow-border";
import { N8nLogo } from "@/components/shared/n8n-logo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function PrizesPage() {
  const [first, second, third, innovation] = EVENT_CONFIG.prizePool.tiers;

  return (
    <PublicShell>
      <CinematicCharacterHero
        character="hulk"
        image="/assets/images/characters/hulk.webp"
        imageAlt="Hulk combination artwork featuring gamma battle stance and electric blue lighting"
        imageWidth={1920}
        imageHeight={1080}
        eyebrow="Hack With DYPTC 2027 · Impact Vault"
        title="PRIZES &"
        accentWord="REWARDS"
        subtitle={`${formatINR(EVENT_CONFIG.prizePool.totalINR)} Proposed Cash Prize Pool`}
        description="Direct cash awards proposed for top-performing teams. Non-cash perks—when verified—are always listed separately from the cash prize total."
        contentPosition="bottom-center"
        gradientDirection="bottom"
        imagePosition="50% 10%"
        mobilePosition="50% 8%"
        overlayOpacity={0.22}
        themeColors={{
          primary: "#22C55E",
          secondary: "#38BDF8",
          accent: "#84CC16",
          bg: "#050A08",
          glow: "rgba(34, 197, 94, 0.36)",
        }}
        status={
          <Badge className="border-[#22C55E]/50 bg-[#22C55E]/15 text-[#84CC16] backdrop-blur-sm">
            Proposed Pool · Separate From In-Kind Perks
          </Badge>
        }
      />

      <CinematicSection
        backdrop="subtle"
        className="relative border-b border-[#22C55E]/20 bg-[#050A08] space-y-14"
      >
        {/* Subtle ground-crack texture accent behind prize cards (never distracting) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 200"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 w-full opacity-[0.12]"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M400 0 L382 44 L415 80 L368 122 L392 162 L355 200 M382 44 L318 68 L272 52 M415 80 L488 106 L546 92 M368 122 L292 146 L236 176 M392 162 L462 178 L528 198"
            stroke="#22C55E"
            strokeWidth="1.5"
          />
        </svg>
        <div>
          <SectionHeading
            eyebrow="Championship Podium"
            title="Proposed Cash Award Distribution"
            align="center"
          />
          <StaggerContainer className="mt-10 grid grid-cols-1 items-end gap-5 md:grid-cols-3">
            {[
              { tier: second, height: "md:min-h-[250px]", border: "border-slate-300/40", badge: "2nd Place" },
              { tier: first, height: "md:min-h-[300px]", border: "border-metallic-gold/65", badge: "1st Place · Champion" },
              { tier: third, height: "md:min-h-[230px]", border: "border-fire-orange/45", badge: "3rd Place" },
            ].map((slot) => (
              <StaggerItem key={slot.tier.id} variant="scale">
              <HolographicCard
                interactive
                className={`flex flex-col justify-between p-6 text-center ${slot.height} ${slot.border}`}
              >
                {slot.tier.id === "first-prize" ? (
                  <span
                    aria-hidden="true"
                    className="animate-golden-sweep pointer-events-none absolute inset-y-0 -left-16 w-20 bg-gradient-to-r from-transparent via-metallic-gold/25 to-transparent"
                  />
                ) : null}
                <div className="space-y-3">
                  <Badge variant={slot.tier.id === "first-prize" ? "gold" : "neutral"}>
                    {slot.badge}
                  </Badge>
                  <Trophy
                    className={`mx-auto h-8 w-8 transition-transform duration-200 group-hover:scale-110 ${slot.tier.id === "first-prize" ? "text-metallic-gold" : "text-platinum-white/75"}`}
                    aria-hidden="true"
                  />
                  <p className="font-display text-3xl font-black text-metallic sm:text-4xl">
                    <AnimatedCounter value={slot.tier.amountINR} prefix="₹" durationMs={1050} />
                  </p>
                  <h2 className="font-heading text-lg font-semibold text-platinum-white">
                    {slot.tier.title}
                  </h2>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  {slot.tier.description}
                </p>
              </HolographicCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal variant="fade-up" delay={0.1}>
          <HolographicCard className="mt-5 flex flex-col items-start justify-between gap-4 border-emerald-500/25 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <Award className="mt-0.5 h-6 w-6 shrink-0 text-metallic-gold" aria-hidden="true" />
              <div>
                <Badge variant="gold">Special Cash Award</Badge>
                <h3 className="mt-2 font-heading text-lg font-semibold text-platinum-white">
                  {innovation.title} — {formatINR(innovation.amountINR)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{innovation.description}</p>
              </div>
            </div>
          </HolographicCard>
          </ScrollReveal>
        </div>

        {/* Exclusive Finalist Benefits — Strictly separate from cash prize pool */}
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Confirmed In-Kind Sponsorship · Non-Cash"
            title="EXCLUSIVE FINALIST BENEFITS"
            description={`Partner subscriptions and credits are awarded separately and are NOT counted inside the ${formatINR(EVENT_CONFIG.prizePool.totalINR)} proposed cash prize pool.`}
            align="center"
          />

          <ScrollReveal variant="blur-sharp">
          <div className="relative overflow-hidden rounded-2xl border border-[#FF6D5A]/50 bg-[#090B1A]/90 p-6 shadow-[0_0_48px_rgba(255,109,90,0.14)] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF6D5A]/18 blur-3xl"
            />
            <GlowBorder color="#FF6D5A" secondaryColor="#FFC96C" />
            <svg
              aria-hidden="true"
              viewBox="0 0 640 200"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.2]"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M-10 160 C 120 160, 180 54, 320 54 C 460 54, 520 140, 650 140"
                stroke="#FF6D5A"
                strokeWidth="1.25"
                className="animate-n8n-flow"
              />
              <circle cx="320" cy="54" r="3.5" fill="#FF6D5A" />
              <circle cx="490" cy="96" r="2.5" fill="#FFC96C" />
            </svg>

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <N8nLogo size="lg" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6D5A]/50 bg-[#FF6D5A]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF8C7A]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Sponsored by n8n
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold text-platinum-white sm:text-3xl">
                    n8n Cloud Pro Subscription
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-platinum-white/80 sm:text-base">
                    Unlock the power of intelligent automation with one month of complimentary n8n Cloud Pro access. Build AI agents, connect applications and automate workflows throughout your hackathon journey.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF6D5A]/30 bg-cosmic-black/70 px-3 py-1.5 font-mono text-platinum-white">
                    <Users className="h-3.5 w-3.5 text-[#FF6D5A]" aria-hidden="true" />
                    Up to 500 licenses
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF6D5A]/30 bg-cosmic-black/70 px-3 py-1.5 font-mono text-platinum-white">
                    <Clock className="h-3.5 w-3.5 text-[#FF6D5A]" aria-hidden="true" />
                    One month from activation
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-cosmic-black/70 px-3 py-1.5 font-mono text-platinum-white/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-metallic-gold" aria-hidden="true" />
                    Exclusive to shortlisted Grand Finale participants
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-4 rounded-xl border border-[#FF6D5A]/30 bg-cosmic-black/75 p-6 lg:min-w-[240px] lg:items-center lg:text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8C7A]">
                  Grand Finale Perk
                </p>
                <p className="font-display text-3xl font-black text-[#FF6D5A] sm:text-4xl">
                  1 Month Free
                </p>
                <Button
                  asChild
                  className="w-full bg-[#FF6D5A] font-semibold text-[#0B0D18] hover:bg-[#FF8170]"
                >
                  <a href="https://n8n.io" target="_blank" rel="noopener noreferrer">
                    Learn More
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <HolographicCard className="space-y-3 p-6">
            <h3 className="font-heading text-lg font-semibold text-platinum-white">
              Additional Non-Cash Rewards (Separate From Cash Pool)
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Certificates", "Winner trophies", "Event merchandise (subject to availability)", "Verified partner software subscriptions / API credits (only if confirmed)"].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-metallic-gold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </HolographicCard>

          <HolographicCard className="space-y-3 p-6">
            <h3 className="font-heading text-lg font-semibold text-platinum-white">
              Reward Eligibility Information
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Final award disbursement criteria, tax/TDS requirements (if applicable), and verification procedures remain subject to institutional approval by E-Cell DYPTC and D. Y. Patil Technical Campus.
            </p>
          </HolographicCard>
        </div>
      </CinematicSection>
    </PublicShell>
  );
}
