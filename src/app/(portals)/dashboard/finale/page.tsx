"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Bus,
  CalendarDays,
  CheckCircle2,
  Download,
  MapPin,
  QrCode,
  Utensils,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { triggerBlobDownload } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";

const CHECKLIST_ITEMS = [
  { key: "idCard", label: "Digital demo entry pass ready" },
  { key: "collegeId", label: "Valid institutional photo ID card" },
  { key: "laptopChargers", label: "Laptops, chargers & power strip" },
  { key: "codeRepo", label: "Base project boilerplate & repository access" },
  { key: "travelPlan", label: "Travel plan to Talsande / Vathar verified" },
];

export default function ParticipantFinalePage() {
  const {
    team,
    profile,
    shortlistState,
    payment,
    finale,
    confirmFinaleParticipation,
    toggleFinaleChecklist,
    simulateCheckIn,
  } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const downloadInvitation = () => {
    const text = [
      "HACK WITH DYPTC 2027 — GRAND FINALE INVITATION (DEMO ONLY)",
      "===========================================================",
      `Participant: ${profile.fullName} (${profile.participantId})`,
      `Team: ${team?.name ?? "Demo Team"} (${team?.id ?? "—"})`,
      `Dates: ${EVENT_CONFIG.grandFinaleDateLabel} (${EVENT_CONFIG.durationHours} Hours)`,
      `Venue: ${EVENT_CONFIG.contact.campusAddress}`,
      `Reporting Time: ${finale.reportingTimeLabel}`,
      "",
      "NOTE: This is a local frontend demonstration invitation, NOT an official pass.",
    ].join("\n");
    triggerBlobDownload(new Blob([text], { type: "text/plain" }), "HWD2027-DEMO-Invitation.txt");
    showToast({ title: "Demo invitation downloaded" });
  };

  return (
    <ParticipantShell
      pageTitle="Grand Finale"
      accentMode="finale"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Grand Finale" },
      ]}
    >
      {/* Dual Thanos & Doctor Doom Atmosphere Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-[#FF8C32]/35 bg-[#050610]">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/assets/images/environments/finale-dual-rift.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(5,6,16,0.92) 0%, rgba(5,6,16,0.68) 55%, rgba(5,6,16,0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-purple-400/45 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] text-purple-200 uppercase">
                Thanos &amp; Doctor Doom Theme
              </span>
              <StagePill status={finale.checkedIn ? "Checked In" : finale.confirmed ? "Confirmed" : shortlistState} />
            </div>
            <h2 className="font-display text-2xl font-black text-[#F4F4F5] sm:text-4xl">
              OFFLINE GRAND FINALE
            </h2>
            <p className="max-w-2xl text-sm text-[#D8DCE8]">
              {EVENT_CONFIG.grandFinaleDateLabel} · {EVENT_CONFIG.durationHours}-Hour National-Level Agentic AI Sprint at {EVENT_CONFIG.institution}, {EVENT_CONFIG.venue}.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            {shortlistState === "shortlisted" && payment.state === "successful" && !finale.confirmed ? (
              <Button
                type="button"
                onClick={() => {
                  confirmFinaleParticipation();
                  showToast({ title: "Finale Participation Confirmed (Demo)" });
                }}
                className="bg-[#FF8C32] text-[#050610] hover:bg-[#FFA052]"
              >
                Confirm Participation
              </Button>
            ) : null}
            {finale.confirmed && !finale.checkedIn ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  simulateCheckIn();
                  showToast({ title: "Demo Check-In Simulated" });
                }}
                className="border-[#00D4FF]/45 text-[#00D4FF]"
              >
                Preview Check-In
              </Button>
            ) : null}
            <Button asChild variant="outline">
              <Link href="/dashboard/id-card">
                <QrCode className="h-4 w-4" aria-hidden="true" />
                Digital Entry Pass
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <DemoNoticeBanner compact message="Confirmed facilities, table assignments, and reporting timings are NOT invented here." />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <CmdCard accent="gold" className="space-y-4 p-6 lg:col-span-7">
          <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
            Logistics &amp; Reporting Overview
          </h3>
          <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <LogisticsTile icon={CalendarDays} label="Reporting Time" value={finale.reportingTimeLabel} />
            <LogisticsTile icon={MapPin} label="Assigned Room / Table" value={finale.assignedTable ?? "TBA (Allocated prior to event)"} />
            <LogisticsTile icon={Bus} label="Transportation" value="Planned college bus pickup from Vathar (timings TBA)" />
            <LogisticsTile icon={Utensils} label="Food & Refreshments" value="Planned campus meals & refreshments during 28-hour sprint" />
          </div>
          <div className="rounded-lg border border-[#FFC96C]/35 bg-[#FFC96C]/10 p-3.5 text-xs text-[#F4F4F5]">
            <strong className="text-[#FFC96C]">Accommodation Notice:</strong> Hostel accommodation is <strong>not available</strong>. Designated resting areas with mattresses are planned inside the venue.
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" variant="outline" size="sm" onClick={downloadInvitation}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Demo Invitation
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/travel">Travel Directions (/travel)</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/facilities">Facilities (/facilities)</Link>
            </Button>
          </div>
        </CmdCard>

        <CmdCard accent="cyan" className="space-y-4 p-6 lg:col-span-5">
          <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
            Grand Finale Checklist
          </h3>
          <ul className="space-y-2.5">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(finale.checklist[item.key]);
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => toggleFinaleChecklist(item.key)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-[#080A20] px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[#00D4FF]/40"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${checked ? "text-[#00D4FF]" : "text-[#64748B]"}`}
                      aria-hidden="true"
                    />
                    <span className={checked ? "text-[#F4F4F5] line-through opacity-75" : "text-[#D8DCE8]"}>
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-white/10 pt-3 text-xs text-[#A5AECB]">
            Emergency Help Desk: <span className="font-mono text-[#F4F4F5]">TBA (Published prior to finale)</span>
          </div>
        </CmdCard>
      </div>
    </ParticipantShell>
  );
}

function LogisticsTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#080A20] p-3.5">
      <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#00D4FF] uppercase">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE8]">{value}</p>
    </div>
  );
}
