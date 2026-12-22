"use client";

import { CheckCircle2, ClipboardList } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerDutiesPage() {
  const { volunteers, volunteerPreferences, toggleVolunteerTaskCompleted, toggleVolunteerAcknowledge } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];
  const perms = me ? VOLUNTEER_DEPT_PERMISSIONS[me.duty] : null;

  return (
    <VolunteerShell
      pageTitle="My Duties"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "My Duties" }]}
    >
      <VolIntro
        eyebrow="Department Assignment"
        title="Assigned Duties &amp; Permissions"
        description="Toggle duty completion status synced straight with Admin & Organizer rosters."
      />
      <VolBanner />

      {me && perms ? (
        <VolCard accent="red" className="space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-white">
              <ClipboardList className="h-4 w-4 text-[#EF4444]" />
              Active Assignment: {me.duty}
            </h3>
            <VolBadge label={me.taskCompleted ? "Completed" : "Active"} />
          </div>
          <p className="text-xs text-[#CBD5E1]">
            Location: <strong>{me.location}</strong> · Shift: <strong>{me.shift}</strong> · Coordinator: <strong>{me.coordinator}</strong>
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
            {Object.entries(perms).map(([k, v]) => (
              <span
                key={k}
                className={`rounded-full border px-2.5 py-0.5 font-mono uppercase ${
                  v
                    ? "border-[#3B82F6]/45 bg-[#2563EB]/20 text-[#BFDBFE]"
                    : "border-white/10 bg-white/[0.03] text-[#64748B]"
                }`}
              >
                {k.replace("can", "")}: {v ? "ON" : "OFF"}
              </span>
            ))}
          </div>
        </VolCard>
      ) : null}

      <div className="space-y-3">
        {volunteers.map((v) => (
          <VolCard key={v.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#60A5FA]">{v.id}</span>
                <VolBadge label={v.duty} />
                <VolBadge label={v.taskCompleted ? "Completed" : v.present ? "On Shift" : "Pending"} />
              </div>
              <p className="font-semibold text-white">{v.name}</p>
              <p className="text-xs text-[#94A3B8]">{v.location} · {v.shift}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleVolunteerAcknowledge(v.id);
                  showToast({ title: `${v.id} acknowledgement synced` });
                }}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold ${
                  v.acknowledged
                    ? "border-[#3B82F6]/50 bg-[#2563EB]/20 text-[#BFDBFE]"
                    : "border-white/15 bg-white/5 text-[#CBD5E1]"
                }`}
              >
                {v.acknowledged ? "Acknowledged ✓" : "Acknowledge Duty"}
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleVolunteerTaskCompleted(v.id);
                  showToast({ title: `${v.id} duty status synced` });
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {v.taskCompleted ? "Mark Pending" : "Mark Completed"}
              </button>
            </div>
          </VolCard>
        ))}
      </div>
    </VolunteerShell>
  );
}
