import { AlertCircle } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { CharacterPageHero } from "@/components/public/character-page-hero";
import { CinematicSection } from "@/components/cinematic/cinematic-section";
import { HolographicCard } from "@/components/cinematic/holographic-card";

export interface LegalSection {
  heading: string;
  body: string;
}

export function LegalDocument({
  title,
  accentWord,
  subtitle,
  sections,
}: {
  title: string;
  accentWord: string;
  subtitle: string;
  sections: LegalSection[];
}) {
  return (
    <PublicShell>
      <CharacterPageHero
        eyebrow="S.H.I.E.L.D. Archive · Draft Policy"
        title={title}
        accentWord={accentWord}
        subtitle={subtitle}
        description="Structured draft documentation template awaiting formal review and approval by E-Cell DYPTC and D. Y. Patil Technical Campus."
        badgeText="Draft · Pending Approval"
        customVisual={null}
        compact
      />

      <CinematicSection backdrop="subtle" className="border-b border-border">
        <div className="mx-auto max-w-3xl space-y-6">
          <div
            role="note"
            className="flex items-start gap-3 rounded-xl border border-fire-orange/40 bg-fire-orange/10 p-4 text-sm text-orange-100"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-fire-orange" aria-hidden="true" />
            <p>
              <strong>Draft Notice:</strong> This page is a non-binding template pending official legal review. No finalized contractual obligations or data-retention promises are made here.
            </p>
          </div>

          {sections.map((sec) => (
            <HolographicCard key={sec.heading} className="space-y-2.5 p-6">
              <h2 className="font-heading text-lg font-semibold text-platinum-white">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{sec.body}</p>
            </HolographicCard>
          ))}

          <p className="pt-2 text-center font-mono text-xs text-muted-foreground">
            {EVENT_CONFIG.organizer} · {EVENT_CONFIG.institution}, {EVENT_CONFIG.venue}
          </p>
        </div>
      </CinematicSection>
    </PublicShell>
  );
}
