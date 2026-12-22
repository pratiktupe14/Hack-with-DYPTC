import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { ScrollReveal } from "@/components/cinematic/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Verification Seal · Doctor Strange Theme"
        title="Certificate"
        accentWord="Verification"
        subtitle={`Lookup ID: ${id}`}
        description="Official digital certificate verification template supporting ID, authorized recipient name, category, event, issue date, and verification status."
        badgeText="Backend Pending"
      />

      <CinematicSection backdrop="subtle" className="border-b border-border">
        <ScrollReveal variant="scale">
        <HolographicCard className="mx-auto max-w-2xl space-y-6 border-metallic-gold/35 p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-metallic-gold/45 bg-metallic-gold/12 text-metallic-gold shadow-[0_0_40px_-10px_rgba(255,201,108,0.4)]">
            <ShieldAlert className="h-8 w-8" aria-hidden="true" />
          </div>

          <Badge variant="orange">Status: Verification Unavailable</Badge>

          <h2 className="font-display text-2xl font-bold text-platinum-white">
            Certificate verification is unavailable until the backend is integrated.
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            No certificate record is issued or verified for ID{" "}
            <span className="font-mono text-platinum-white">{id}</span> during this frontend-only stage for {EVENT_CONFIG.name}.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button asChild variant="cinematic">
              <Link href="/results">View Results Page</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
          </div>
        </HolographicCard>
        </ScrollReveal>
      </CinematicSection>
    </PublicShell>
  );
}
