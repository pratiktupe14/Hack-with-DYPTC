"use client";

import { Printer } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { IsoQrCode } from "@/components/shared/iso-qr-code";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerIdCardPage() {
  const { volunteers, volunteerPreferences } = useCommandStore();
  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];

  const qrPayload = `DEMO-VOL-PASS|${me?.id ?? "DEMO-VOL-01"}|${me?.duty ?? "Crew"}`;

  return (
    <VolunteerShell
      pageTitle="Digital ID Card"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Digital ID Card" }]}
    >
      <VolIntro
        eyebrow="Crew Badge"
        title="Volunteer Digital ID Card"
        description="Real ISO/IEC 18004 decodable QR code generated completely offline for field demo verification."
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white print:hidden"
          >
            <Printer className="h-3.5 w-3.5" />Print Pass
          </button>
        }
      />
      <VolBanner message="DEMO CREDENTIAL ONLY — NOT AN OFFICIAL ENTRY PASS." />

      <div className="mx-auto max-w-sm">
        <VolCard accent="dual" className="overflow-hidden border-[#DC2626]/55">
          <div className="bg-gradient-to-r from-[#DC2626] via-[#991B1B] to-[#1D4ED8] px-5 py-4 text-white">
            <p className="font-display text-xs font-bold tracking-widest uppercase">
              {EVENT_CONFIG.name}
            </p>
            <p className="font-mono text-[10px] tracking-[0.18em] text-blue-100 uppercase">
              Official Crew Badge (Demo)
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4 p-6 text-center">
            <div className="space-y-1">
              <p className="font-display text-lg font-bold text-white">{me?.name}</p>
              <p className="font-mono text-xs text-[#60A5FA]">{me?.id}</p>
              <div className="flex justify-center gap-2 pt-1">
                <VolBadge label={me?.duty ?? "Crew"} />
                <VolBadge label={volunteerPreferences.shiftCheckedIn ? "On Shift" : "Off Shift"} />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-3 shadow-lg">
              <IsoQrCode value={qrPayload} size={176} />
            </div>

            <div className="w-full space-y-1 rounded-xl border border-white/10 bg-[#060A18]/80 p-3 text-xs text-[#CBD5E1]">
              <p><strong>Location:</strong> {me?.location}</p>
              <p><strong>Shift:</strong> {me?.shift}</p>
              <p><strong>Coordinator:</strong> {me?.coordinator}</p>
            </div>

            <p className="font-mono text-[9.5px] tracking-[0.18em] text-[#FCA5A5] uppercase">
              DEMO WATERMARK · {EVENT_CONFIG.grandFinaleDateLabel}
            </p>
          </div>
        </VolCard>
      </div>
    </VolunteerShell>
  );
}
