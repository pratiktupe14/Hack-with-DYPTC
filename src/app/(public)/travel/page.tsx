import { Bus, Clock, MapPin, Navigation } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { ImageReveal, StaggerContainer, StaggerItem } from "@/components/motion/scroll-primitives";
import { Badge } from "@/components/ui/badge";

export default function TravelPage() {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Transit Vector · Star-Lord Theme"
        title="Venue &"
        accentWord="Transportation"
        subtitle="Reaching Talsande, Kolhapur"
        description="Logistics overview for shortlisted Grand Finale participants traveling to D. Y. Patil Technical Campus. Exact pickup timings and coordinator contacts remain TBA."
        badgeText="Schedules TBA"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="space-y-4 lg:col-span-6">
            <HolographicCard interactive className="space-y-3 border-fire-orange/35 p-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-fire-orange" aria-hidden="true" />
                <h2 className="font-heading text-lg font-semibold text-platinum-white">Official Venue</h2>
              </div>
              <p className="text-sm text-platinum-white/90">{EVENT_CONFIG.institution}</p>
              <p className="text-sm text-muted-foreground">{EVENT_CONFIG.contact.campusAddress}</p>
            </HolographicCard>

            <HolographicCard interactive className="space-y-3 border-purple-500/30 p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bus className="h-5 w-5 text-metallic-gold" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-semibold text-platinum-white">Planned Bus Pickup</h2>
                </div>
                <Badge variant="orange">TBA</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                College bus pickup is planned from <strong className="text-platinum-white">Vathar</strong>. Bus timings, capacities, pickup landmarks, and transport coordinator phone numbers will be published once confirmed.
              </p>
            </HolographicCard>
          </ScrollReveal>

          <ImageReveal delay={0.1} className="rounded-xl lg:col-span-6">
          <HolographicCard className="flex h-full flex-col justify-center border-fire-orange/25 p-6">
            <svg
              viewBox="0 0 520 240"
              aria-label="Schematic transit vector from Vathar to D. Y. Patil Technical Campus"
              className="h-auto w-full"
              fill="none"
            >
              <rect width="520" height="240" rx="14" fill="#050610" />
              <path
                d="M80 140 C200 60, 310 185, 430 105"
                stroke="#FF8C32"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="animate-n8n-flow"
              />
              <circle cx="80" cy="140" r="14" fill="#7851D7" fillOpacity="0.3" stroke="#7851D7" strokeWidth="2" />
              <circle cx="80" cy="140" r="5" fill="#F4F4F5" />
              <text x="80" y="178" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontFamily="monospace">VATHAR</text>
              <circle cx="430" cy="105" r="20" fill="#FF8C32" fillOpacity="0.22" stroke="#FFC96C" strokeWidth="2" />
              <circle cx="430" cy="105" r="6" fill="#FFC96C" />
              <text x="415" y="150" textAnchor="middle" fill="#FFC96C" fontSize="12" fontFamily="monospace">DYPTC TALSANDE</text>
            </svg>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Schematic illustration only · Approved map links pending
            </p>
          </HolographicCard>
          </ImageReveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Navigation, title: "Arrival Instructions", desc: "Reporting window and gate directions will be shared with shortlisted teams." },
            { icon: Bus, title: "Return Transportation", desc: "Post-finale return bus schedule from campus to Vathar is TBA." },
            { icon: Clock, title: "Transport Booking", desc: "Planned shuttle booking UI will reside inside the Participant Dashboard." },
          ].map((item) => (
            <StaggerItem key={item.title} variant="card">
              <HolographicCard interactive className="h-full space-y-2 p-5">
                <item.icon className="h-5 w-5 text-fire-orange transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <h3 className="font-heading text-sm font-semibold text-platinum-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </HolographicCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </CinematicSection>
    </PublicShell>
  );
}
