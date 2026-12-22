import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Camera,
  Flame,
  Gamepad2,
  MapPin,
  Mic,
  Music,
  Sparkles,
} from "lucide-react";
import { BEYOND_THE_CODE } from "@/data/home";
import { EVENT_CONFIG } from "@/config/event";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { ImageReveal, StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ACTIVITY_ICONS = {
  music: Music,
  flame: Flame,
  gamepad: Gamepad2,
  sparkles: Sparkles,
  mic: Mic,
  camera: Camera,
} as const;

export function BeyondVenueSection() {
  return (
    <>
      {/* Section 13 — Beyond The Code */}
      <CinematicSection id="beyond" backdrop="dual" className="border-b border-border">
        <SectionHeading
          eyebrow="Entertainment & Networking"
          title="BEYOND THE CODE"
          description="Proposed community experiences planned around the build sprint. All activities are optional and subject to campus approval."
          align="center"
        />

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEYOND_THE_CODE.map((item) => {
            const Icon = ACTIVITY_ICONS[item.iconKey];
            return (
              <StaggerItem key={item.id} variant="card">
                <HolographicCard interactive className="flex h-full flex-col gap-3 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cosmic-purple/40 bg-cosmic-purple/15 text-metallic-gold transition-transform duration-200 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <Badge variant="neutral">Proposed</Badge>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-platinum-white">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </HolographicCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </CinematicSection>

      {/* Section 14 — Venue & Transportation */}
      <CinematicSection id="venue" backdrop="subtle" className="border-b border-border">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="space-y-5 lg:col-span-6">
            <SectionHeading
              eyebrow="Venue & Transportation"
              title="D. Y. Patil Technical Campus"
              description={`${EVENT_CONFIG.venue}. College bus transportation from Vathar is planned for shortlisted Grand Finale participants.`}
            />

            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-1/80 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-fire-orange" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-semibold text-platinum-white">
                    Campus Location
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {EVENT_CONFIG.institution}, {EVENT_CONFIG.venue}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-1/80 p-4">
                <Bus className="mt-0.5 h-5 w-5 shrink-0 text-metallic-gold" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-semibold text-platinum-white">
                    Planned College Bus Connectivity
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    College bus transportation from Vathar is planned. Exact bus timings, pickup points, and coordinator contacts will be announced once finalized.
                  </p>
                </div>
              </div>
            </div>

            <Button asChild variant="outline">
              <Link href="/travel">
                Transportation Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </ScrollReveal>

          <ImageReveal delay={0.1} className="rounded-2xl lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-1/80 p-6 sm:p-8">
              <svg
                viewBox="0 0 520 260"
                aria-label="Schematic transit vector from Vathar to D. Y. Patil Technical Campus, Talsande"
                className="h-auto w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="routeLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7851D7" />
                    <stop offset="50%" stopColor="#FFC96C" />
                    <stop offset="100%" stopColor="#FF8C32" />
                  </linearGradient>
                </defs>
                <rect width="520" height="260" rx="16" fill="#050610" />
                <path d="M0 190 Q130 140 260 175 T520 130" stroke="rgba(244,244,245,0.06)" strokeWidth="2" />
                <path d="M0 80 Q180 120 320 65 T520 90" stroke="rgba(244,244,245,0.06)" strokeWidth="2" />
                <path
                  d="M90 155 C195 75, 310 195, 425 110"
                  stroke="url(#routeLine)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="animate-n8n-flow"
                />
                <circle cx="90" cy="155" r="14" fill="#7851D7" fillOpacity="0.25" stroke="#7851D7" strokeWidth="2" />
                <circle cx="90" cy="155" r="5" fill="#F4F4F5" />
                <text x="90" y="192" textAnchor="middle" fill="#F4F4F5" fontSize="13" fontFamily="monospace">
                  VATHAR
                </text>
                <text x="90" y="210" textAnchor="middle" fill="#a5aecb" fontSize="10" fontFamily="monospace">
                  Planned bus route
                </text>

                <circle cx="425" cy="110" r="22" fill="#FF8C32" fillOpacity="0.2" stroke="#FFC96C" strokeWidth="2" />
                <circle cx="425" cy="110" r="7" fill="#FFC96C" />
                <text x="415" y="156" textAnchor="middle" fill="#FFC96C" fontSize="13" fontFamily="monospace">
                  DYPTC TALSANDE
                </text>
                <text x="415" y="174" textAnchor="middle" fill="#a5aecb" fontSize="10" fontFamily="monospace">
                  Kolhapur, Maharashtra
                </text>
              </svg>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Schematic illustration only · Approved campus photography pending
              </p>
            </div>
          </ImageReveal>
        </div>
      </CinematicSection>
    </>
  );
}
