"use client";

import { useState } from "react";
import { Ban, CheckCircle2, ShieldQuestion } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PreviewState = "valid" | "invalid" | "revoked";

/**
 * Isolated development preview ONLY (gated off in production by src/app/preview/layout.tsx).
 */
export default function CertificateStatesPreviewPage() {
  const [state, setState] = useState<PreviewState>("valid");

  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="Isolated Dev Preview · Doctor Strange Theme"
        title="Certificate"
        accentWord="States"
        subtitle="Synthetic UI Verification Preview"
        description="Tests valid, invalid, and revoked certificate UI templates. Strictly hidden in production builds."
        badgeText="Synthetic Demo Only"
        customVisual={null}
        compact
      />

      <CinematicSection backdrop="subtle" className="border-b border-border space-y-6">
        <div className="flex flex-wrap justify-center gap-2">
          {(["valid", "invalid", "revoked"] as PreviewState[]).map((s) => (
            <Button
              key={s}
              variant={state === s ? "gold" : "outline"}
              size="sm"
              onClick={() => setState(s)}
            >
              {s.toUpperCase()}
            </Button>
          ))}
        </div>

        <HolographicCard className="mx-auto max-w-2xl space-y-5 p-8 text-center">
          {state === "valid" ? (
            <>
              <CheckCircle2 className="mx-auto h-10 w-10 text-metallic-gold" aria-hidden="true" />
              <Badge variant="gold">Synthetic State: Valid UI Template</Badge>
              <div className="grid grid-cols-1 gap-3 border-t border-border pt-4 text-left text-sm sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Certificate ID</p>
                  <p className="font-mono text-platinum-white">SYNTH-UI-DEMO-001</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Participant Name</p>
                  <p className="text-platinum-white">Synthetic Sample Name</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Certificate Type</p>
                  <p className="text-platinum-white">Sample Participation Template</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Issue Date</p>
                  <p className="text-platinum-white">TBA (Demo Only)</p>
                </div>
              </div>
            </>
          ) : state === "invalid" ? (
            <>
              <ShieldQuestion className="mx-auto h-10 w-10 text-fire-orange" aria-hidden="true" />
              <Badge variant="orange">Synthetic State: Invalid / Not Found</Badge>
              <p className="text-sm text-muted-foreground">
                No matching record exists in the future ledger for {EVENT_CONFIG.name}.
              </p>
            </>
          ) : (
            <>
              <Ban className="mx-auto h-10 w-10 text-red-400" aria-hidden="true" />
              <Badge variant="crimson">Synthetic State: Revoked</Badge>
              <p className="text-sm text-muted-foreground">
                This certificate template demonstrates how a revoked credential warning appears.
              </p>
            </>
          )}
        </HolographicCard>
      </CinematicSection>
    </PublicShell>
  );
}
