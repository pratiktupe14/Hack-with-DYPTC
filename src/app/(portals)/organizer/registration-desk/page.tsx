"use client";

import { useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerRegistrationDeskPage() {
  const { participants, teams, payments, checkInParticipant, toggleParticipantDistribution } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = q
    ? participants.filter((p) => `${p.id} ${p.fullName} ${p.college} ${p.teamId ?? ""}`.toLowerCase().includes(q))
    : participants;

  return (
    <OrganizerShell
      pageTitle="Registration Desk"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Registration Desk" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Front Desk Ops
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Registration Verification &amp; Kits</h2>
      </div>
      <ManagementNotification
        tone="info"
        message="Verify registration status, payment state (read-only lookup), welcome kits, and physical ID cards. No real payments are processed here."
      />

      <ManagementCard className="p-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lookup participant ID, name, team, or college..."
            className="h-10 w-full rounded-[10px] border border-[#CBD5E1] pr-3 pl-9 text-xs"
          />
        </div>
      </ManagementCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((p) => {
          const team = teams.find((t) => t.id === p.teamId);
          const pay = payments.find((x) => x.teamId === p.teamId);
          return (
            <ManagementCard key={p.id} className="space-y-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">{p.id}</span>
                  <h3 className="mgmt-heading text-sm">{p.fullName}</h3>
                  <p className="text-[11px] text-[#64748B]">
                    {team ? `${team.name} (${team.id})` : "No team"} · {p.college}
                  </p>
                </div>
                <ManagementStatusBadge label={p.checkedIn ? "Checked In" : "Pending"} />
              </div>

              <div className="flex flex-wrap gap-2 text-[11px]">
                <span className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-[#475569]">
                  Payment: <strong className="text-[#0F172A]">{pay?.status ?? "not_eligible"}</strong>
                </span>
                <span className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 text-[#475569]">
                  Dietary: <strong className="text-[#0F172A]">{p.dietary}</strong>
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={p.checkedIn}
                  onClick={() => {
                    const res = checkInParticipant(p.id);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[10px] bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-45"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {p.checkedIn ? "Checked In" : "Check In"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleParticipantDistribution(p.id, "kit")}
                  className={`cursor-pointer rounded-[10px] border px-3 py-1.5 text-xs font-semibold ${
                    p.welcomeKitDistributed
                      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                      : "border-[#E2E8F0] bg-white text-[#475569]"
                  }`}
                >
                  {p.welcomeKitDistributed ? "Kit Issued ✓" : "Issue Kit"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleParticipantDistribution(p.id, "id")}
                  className={`cursor-pointer rounded-[10px] border px-3 py-1.5 text-xs font-semibold ${
                    p.idCardDistributed
                      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                      : "border-[#E2E8F0] bg-white text-[#475569]"
                  }`}
                >
                  {p.idCardDistributed ? "ID Issued ✓" : "Issue ID"}
                </button>
              </div>
            </ManagementCard>
          );
        })}
      </div>
    </OrganizerShell>
  );
}
