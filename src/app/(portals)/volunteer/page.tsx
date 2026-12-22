"use client";

import Link from "next/link";
import {
  AlertTriangle,
  Boxes,
  Bus,
  ClipboardCheck,
  CreditCard,
  QrCode,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import {
  VolBadge,
  VolBanner,
  VolCard,
  VolKpi,
} from "@/components/volunteer/volunteer-primitives";

export default function VolunteerHomePage() {
  const {
    volunteers,
    participants,
    meals,
    incidents,
    tasks,
    volunteerPreferences,
    toggleVolunteerShiftCheckIn,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];

  const checkedIn = participants.filter((p) => p.checkedIn).length;
  const mealsGiven = meals.reduce((s, m) => s + m.redeemedCount, 0);
  const openInc = incidents.filter((i) => i.status === "Open" || i.status === "Escalated").length;
  const myTasks = tasks.filter((t) => t.assigneeType === "Volunteer").length;
  const critical = incidents.filter((i) => i.priority === "Critical" && i.status !== "Resolved" && i.status !== "Closed");

  return (
    <VolunteerShell
      pageTitle="Field Command"
      breadcrumbs={[{ label: "Volunteer Portal" }, { label: "Home" }]}
    >
      {/* Mobile-first Spider-Man Hero */}
      <VolCard accent="dual" className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#FCA5A5] uppercase">
              {EVENT_CONFIG.shortName} · Spider-Man Field Ops
            </p>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              {me?.name ?? "Volunteer Crew (Demo)"}
            </h2>
            <p className="text-xs text-[#CBD5E1]">
              {me?.duty} · {me?.location} · {me?.shift}
            </p>
          </div>
          <VolBadge label={volunteerPreferences.shiftCheckedIn ? "On Shift" : "Off Shift"} />
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              toggleVolunteerShiftCheckIn();
              showToast({
                title: volunteerPreferences.shiftCheckedIn
                  ? "Checked out of shift (synced)"
                  : "Checked in to shift (synced)",
              });
            }}
            className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors ${
              volunteerPreferences.shiftCheckedIn
                ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
                : "bg-[#DC2626] hover:bg-[#B91C1C]"
            }`}
          >
            {volunteerPreferences.shiftCheckedIn ? "End Shift (Check Out)" : "Start Shift (Check In)"}
          </button>
          <Link
            href="/volunteer/scanner"
            className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
          >
            <QrCode className="h-4 w-4" />
            Launch QR Scanner
          </Link>
          <Link
            href="/volunteer/id-card"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            <CreditCard className="h-4 w-4" />
            My Digital ID
          </Link>
        </div>
      </VolCard>

      {critical.length > 0 ? (
        <Link
          href="/volunteer/incidents"
          className="flex items-start gap-2.5 rounded-xl border border-[#EF4444]/50 bg-[#DC2626]/15 px-4 py-3 text-xs text-[#FECACA]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
          <span>
            <strong className="uppercase">Critical Alert: </strong>
            {critical[0].title} ({critical[0].location}) — tap to view details.
          </span>
        </Link>
      ) : null}

      <VolBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <VolKpi label="Checked In" value={`${checkedIn} / ${participants.length}`} hint="Live roster sync" tone="blue" />
        <VolKpi label="Meals Served" value={mealsGiven} hint="Across 5 counters" tone="white" />
        <VolKpi label="Open Incidents" value={openInc} hint="Needs crew triage" tone={openInc > 0 ? "red" : "blue"} />
        <VolKpi label="Crew Tasks" value={myTasks} hint="Assigned to volunteers" tone="blue" />
      </div>

      {/* Big thumb-friendly field grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "QR Scanner", href: "/volunteer/scanner", icon: QrCode },
          { label: "Verify Pass", href: "/volunteer/verify", icon: ShieldCheck },
          { label: "Attendance", href: "/volunteer/attendance", icon: ClipboardCheck },
          { label: "Food Desk", href: "/volunteer/food", icon: Utensils },
          { label: "Transport", href: "/volunteer/transport", icon: Bus },
          { label: "Inventory", href: "/volunteer/inventory", icon: Boxes },
        ].map((q) => {
          const Icon = q.icon;
          return (
            <Link
              key={q.href}
              href={q.href}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-[#0B1228] p-4 text-center text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-[#DC2626]/55 hover:bg-[#111B3A]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626]/25 to-[#2563EB]/25 text-[#FCA5A5]">
                <Icon className="h-5 w-5" />
              </span>
              {q.label}
            </Link>
          );
        })}
      </div>
    </VolunteerShell>
  );
}
