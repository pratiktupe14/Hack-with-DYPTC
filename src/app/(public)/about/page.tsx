import Link from "next/link";
import { ArrowRight, Compass, Cpu, Globe, Rocket, Target, Users } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { ScrollLineDraw, StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Command Directive · Nick Fury Theme"
        title="About Hack With"
        accentWord="DYPTC 2027"
        subtitle="Ideate • Innovate • Execute"
        description={`A national-level ${EVENT_CONFIG.theme} hackathon organized by ${EVENT_CONFIG.organizer} at ${EVENT_CONFIG.institution}, ${EVENT_CONFIG.venue}.`}
        badgeText="Command Centre"
        actions={
          <>
            <Button asChild variant="cinematic">
              <Link href="/missions">
                Explore Domains
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/register">Registration</Link>
            </Button>
          </>
        }
      />

      <CinematicSection backdrop="subtle" className="border-b border-border">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="lg:col-span-7">
            <HolographicCard interactive className="h-full space-y-4 border-cyan-500/30 p-6">
              <Badge variant="blue">About Agentic AI</Badge>
              <h2 className="font-display text-2xl font-bold text-platinum-white">
                Autonomous Intelligence Built For Real Operations
              </h2>
              <ScrollLineDraw color="#22D3EE" className="max-w-xs" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Agentic Artificial Intelligence moves beyond single-turn prompts toward systems that reason, plan multi-step workflows, invoke external tools, evaluate results, and adapt reliably inside human-guided boundaries.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hack With DYPTC 2027 challenges student teams across India to design, architect, and demonstrate working autonomous agents addressing industry-focused scenarios during a two-round national journey.
              </p>
            </HolographicCard>
          </ScrollReveal>

          <ScrollReveal variant="slide-right" delay={0.08} className="lg:col-span-5">
            <HolographicCard interactive className="h-full space-y-4 border-cyan-500/25 p-6">
              <Badge variant="neutral">Event Vision</Badge>
              <h2 className="font-heading text-xl font-bold text-cyan-300">
                Ideate • Innovate • Execute
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Empower engineering students to combine rigorous AI architecture with entrepreneurial thinking—transforming bold ideas into demonstrable prototypes supported by planned technical mentorship.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="rounded-lg border border-border bg-surface-0/80 p-3">
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Round 1</p>
                  <p className="mt-1 font-heading font-semibold text-platinum-white">Online Preliminary</p>
                </div>
                <div className="rounded-lg border border-border bg-surface-0/80 p-3">
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Round 2</p>
                  <p className="mt-1 font-heading font-semibold text-cyan-300">28h Offline Finale</p>
                </div>
              </div>
            </HolographicCard>
          </ScrollReveal>
        </div>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Globe, title: "National-Level Competition", desc: "Expected 800+ teams and 2,400+ online participants nationwide." },
            { icon: Cpu, title: "Industry Innovation", desc: "Practical problem domains grounded in real operational workflows." },
            { icon: Rocket, title: "Entrepreneurship", desc: "Product framing and venture-minded execution led by E-Cell DYPTC." },
            { icon: Users, title: "Technical Mentorship", desc: "8 planned technical mentors guiding build checkpoints and reviews." },
            { icon: Target, title: "Structured Evaluation", desc: "12 planned judges reviewing architecture, impact, and autonomy." },
            { icon: Compass, title: "Two-Round Format", desc: "Remote screening into the 19–20 February 2027 campus Grand Finale." },
          ].map((item) => (
            <StaggerItem key={item.title} variant="card">
              <HolographicCard interactive className="h-full space-y-2.5 border-cyan-500/20 p-5">
                <item.icon className="h-5 w-5 text-cyan-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h3 className="font-heading text-base font-semibold text-platinum-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12">
          <SectionHeading
            eyebrow="Organizer Profile"
            title="About E-Cell DYPTC"
            description="The Entrepreneurship Cell of D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra, fosters student innovation, product engineering, and founder readiness through hands-on national initiatives."
          />
        </div>
      </CinematicSection>
    </PublicShell>
  );
}
