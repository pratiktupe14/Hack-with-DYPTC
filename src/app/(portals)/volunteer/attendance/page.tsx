"use client";

import { Download } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro, VolKpi } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerAttendancePage() {
  const { participants, checkInParticipant, checkOutParticipant } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const inCount = participants.filter((p) => p.checkedIn).length;

  return (
    <VolunteerShell
      pageTitle="Attendance"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Attendance" }]}
    >
      <VolIntro
        eyebrow="Live Gate Ledger"
        title="Attendance Management"
        description="Synced instantaneously across Participant, Volunteer, Organizer, and Admin portals."
        actions={
          <button
            type="button"
            onClick={() =>
              exportRowsToCsv(
                "HWD2027-VOL-Attendance.csv",
                ["ID", "Name", "CheckedIn", "InAt", "OutAt"],
                participants.map((p) => [p.id, p.fullName, p.checkedIn, p.checkedInAt ?? "", p.checkedOutAt ?? ""])
              )
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#3B82F6]/45 bg-[#2563EB]/20 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Download className="h-3.5 w-3.5" />Export CSV
          </button>
        }
      />
      <VolBanner />

      <div className="grid grid-cols-3 gap-3">
        <VolKpi label="Total" value={participants.length} tone="white" />
        <VolKpi label="Checked In" value={inCount} tone="blue" />
        <VolKpi label="Pending" value={participants.length - inCount} tone="red" />
      </div>

      <VolCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[540px] text-left text-xs">
          <thead className="border-b border-white/10 font-mono text-[10px] text-[#94A3B8] uppercase">
            <tr>
              <th className="py-2">ID</th>
              <th className="py-2">Participant</th>
              <th className="py-2">Status</th>
              <th className="py-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {participants.map((p) => (
              <tr key={p.id}>
                <td className="py-2.5 font-mono text-[#60A5FA]">{p.id}</td>
                <td className="py-2.5 text-white">{p.fullName}</td>
                <td className="py-2.5"><VolBadge label={p.checkedIn ? "Checked In" : "Pending"} /></td>
                <td className="py-2.5">
                  {p.checkedIn ? (
                    <button
                      type="button"
                      onClick={() => showToast({ title: checkOutParticipant(p.id).message })}
                      className="cursor-pointer rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-[#CBD5E1]"
                    >
                      Check Out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const res = checkInParticipant(p.id);
                        showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                      }}
                      className="cursor-pointer rounded-lg bg-[#DC2626] px-2.5 py-1 text-[11px] font-semibold text-white"
                    >
                      Check In
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </VolCard>
    </VolunteerShell>
  );
}
