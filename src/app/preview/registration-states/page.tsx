"use client";

import { useState } from "react";
import type { RegistrationStatus } from "@/types/event";
import { PublicShell } from "@/components/layout/public-shell";
import { RegistrationComingSoon } from "@/components/registration/registration-coming-soon";
import { RegistrationClosed } from "@/components/registration/registration-closed";
import { RegistrationWizard } from "@/components/registration/registration-wizard";
import { Button } from "@/components/ui/button";

/**
 * Isolated development preview ONLY — never exposed to public navigation as an
 * admin switch. Allows testing all three registration states independently.
 */
export default function RegistrationStatesPreviewPage() {
  const [status, setStatus] = useState<RegistrationStatus>("open");

  return (
    <PublicShell>
      <div className="fixed bottom-4 left-4 z-50 flex flex-wrap items-center gap-1.5 rounded-xl border border-blue-500/40 bg-midnight-navy/95 p-2 shadow-2xl backdrop-blur-md">
        <span className="px-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Dev Preview:
        </span>
        {(["coming_soon", "open", "closed"] as RegistrationStatus[]).map((s) => (
          <Button
            key={s}
            size="sm"
            variant={status === s ? "gold" : "ghost"}
            onClick={() => setStatus(s)}
            className="h-8 text-[11px]"
          >
            {s === "coming_soon" ? "Coming Soon" : s === "open" ? "Open Wizard" : "Closed"}
          </Button>
        ))}
      </div>

      {status === "open" ? (
        <RegistrationWizard isPreviewMode />
      ) : status === "closed" ? (
        <RegistrationClosed />
      ) : (
        <RegistrationComingSoon />
      )}
    </PublicShell>
  );
}
