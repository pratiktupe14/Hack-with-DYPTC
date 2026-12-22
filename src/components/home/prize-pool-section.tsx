import Link from "next/link";
import { ArrowRight, Award, ExternalLink, Sparkles, Trophy } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { THEME_ENVIRONMENTS } from "@/config/environments";
import { formatINR } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { N8nLogo } from "@/components/shared/n8n-logo";
import { EnvironmentBackdrop } from "@/components/cinematic/environment-backdrop";
import { AnimatedCounter } from "@/components/cinematic/animated-counter";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { GlowBorder } from "@/components/motion/glow-border";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function PrizePoolSection() {
  const { totalINR, tiers } = EVENT_CONFIG.prizePool;

  return (
    <section
      id="prizes"
      className="relative overflow-hidden border-b border-border py-20 sm:py-28"
    >
      <EnvironmentBackdrop
        environment={THEME_ENVIRONMENTS.hulk}
        accentColor="#FFC96C"
        secondaryColor="#FF8C32"
        scrim="centered"
      />

      <Container className="relative z-10 space-y-12">
        <ScrollReveal className="mx-auto max-w-3xl space-y-4 text-center">
          <Badge variant="gold">Proposed Cash Prize Pool</Badge>
          <h2 className="font-display text-5xl font-black tracking-tight text-metallic sm:text-7xl">
            <AnimatedCounter value={totalINR} prefix="₹" durationMs={1150} />
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-platinum-white/80 sm:text-base">
            Proposed direct cash awards only. Software subscriptions or API credits are never mixed into the cash prize total.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, idx) => (
            <StaggerItem key={tier.id} variant="scale">
              <HolographicCard
                interactive
                className={
                  idx === 0
                    ? "flex h-full flex-col justify-between border-metallic-gold/55 bg-cosmic-black/75 p-6"
                    : "flex h-full flex-col justify-between bg-cosmic-black/70 p-6"
                }
              >
                {idx === 0 ? (
                  <span
                    aria-hidden="true"
                    className="animate-golden-sweep pointer-events-none absolute inset-y-0 -left-16 w-20 bg-gradient-to-r from-transparent via-metallic-gold/20 to-transparent"
                  />
                ) : null}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-metallic-gold">
                      {tier.rankLabel}
                    </span>
                    {idx === 0 ? (
                      <Trophy className="h-4 w-4 text-metallic-gold transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4 text-fire-orange transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    )}
                  </div>
                  <p className="font-display text-3xl font-extrabold text-metallic">
                    <AnimatedCounter value={tier.amountINR} prefix="₹" durationMs={900 + idx * 120} />
                  </p>
                  <h3 className="font-heading text-base font-semibold text-platinum-white">
                    {tier.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Rewards & Perks — Confirmed Non-Cash Partner Benefit */}
        <ScrollReveal className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6D5A]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Rewards &amp; Perks
              </p>
              <h3 className="font-heading text-xl font-bold text-platinum-white sm:text-2xl">
                Confirmed Partner Benefits
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Non-Cash · Separate from {formatINR(totalINR)} Cash Pool
            </span>
          </div>

          <a
            href="https://n8n.io"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-[#FF6D5A]/45 bg-[#090B1A]/90 p-6 shadow-[0_0_40px_rgba(255,109,90,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6D5A]/85 hover:shadow-[0_0_52px_rgba(255,109,90,0.22)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FF6D5A]/18 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <GlowBorder color="#FF6D5A" secondaryColor="#FFC96C" />
            {/* Subtle animated n8n coral-orange workflow connections */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 180"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M-10 140 C 120 140, 150 48, 280 48 C 410 48, 460 120, 610 120"
                stroke="#FF6D5A"
                strokeWidth="1.25"
                className="animate-n8n-flow"
              />
              <circle cx="280" cy="48" r="3.5" fill="#FF6D5A" />
              <circle cx="445" cy="84" r="2.5" fill="#FFC96C" />
            </svg>

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <N8nLogo size="md" />
                  <span className="inline-flex items-center rounded-full border border-[#FF6D5A]/50 bg-[#FF6D5A]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF8C7A]">
                    Exclusive Grand Finale Perk
                  </span>
                </div>
                <div className="space-y-2">
                  <h4 className="font-heading text-xl font-bold text-platinum-white sm:text-2xl">
                    n8n Cloud Pro Subscription
                  </h4>
                  <p className="max-w-2xl text-sm leading-relaxed text-platinum-white/80">
                    All shortlisted Grand Finale participants will receive a complimentary one-month n8n Cloud Pro subscription to build intelligent AI agents, automate workflows and accelerate their hackathon projects.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 rounded-xl border border-[#FF6D5A]/30 bg-cosmic-black/70 px-6 py-5 lg:items-end lg:text-right">
                <span className="font-display text-3xl font-black tracking-tight text-[#FF6D5A] sm:text-4xl">
                  1 MONTH FREE
                </span>
                <span className="font-mono text-xs text-platinum-white/75">
                  Sponsored by n8n
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#FF9D8D] transition-transform duration-200 group-hover:translate-x-0.5">
                  n8n.io
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </a>
        </ScrollReveal>

        <div className="flex justify-center">
          <Button asChild variant="gold" size="lg">
            <Link href="/prizes">
              View Prize Breakdown
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
