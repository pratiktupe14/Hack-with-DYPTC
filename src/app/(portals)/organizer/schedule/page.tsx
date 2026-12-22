"use client";

import { useState } from "react";
import { Calendar, Download } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { buildConfirmedEventIcsBlob, triggerBlobDownload } from "@/lib/participant-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { OperationsScheduleItem } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerSchedulePage() {
  const { scheduleItems, upsertScheduleItem } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [editing, setEditing] = useState<OperationsScheduleItem | null>(null);

  const exportIcs = () => {
    const blob = buildConfirmedEventIcsBlob();
    triggerBlobDownload(blob, "HWD2027-Schedule-Demo.ics");
    showToast({ title: "Calendar (.ics) exported" });
  };

  return (
    <OrganizerShell
      pageTitle="Event Schedule"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Schedule" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            {EVENT_CONFIG.grandFinaleDateLabel} · {EVENT_CONFIG.durationHours} Hours
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Grand Finale Run-of-Show</h2>
        </div>
        <button
          type="button"
          onClick={exportIcs}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
        >
          <Download className="h-3.5 w-3.5" />
          Export .ICS Calendar
        </button>
      </div>
      <ManagementNotification
        tone="warning"
        message="Unconfirmed session clock timings remain strictly TBA until approved by E-Cell DYPTC."
      />

      <div className="space-y-3">
        {scheduleItems.map((s) => (
          <ManagementCard key={s.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                  <Calendar className="h-3.5 w-3.5" />
                  {s.dayLabel} · {s.timeLabel}
                </span>
                <ManagementStatusBadge label={s.status} />
              </div>
              <h3 className="mgmt-heading text-sm">{s.title}</h3>
              <p className="text-xs text-[#64748B]">{s.committee} · Responsible: {s.owner}</p>
              {s.delayNote ? <p className="text-xs font-medium text-[#DC2626]">Delay: {s.delayNote}</p> : null}
              {s.changeRequest ? <p className="text-xs font-medium text-[#C2410C]">Change Request: {s.changeRequest}</p> : null}
            </div>
            <button
              type="button"
              onClick={() => setEditing(s)}
              className="shrink-0 cursor-pointer rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
            >
              Report Delay / Update
            </button>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal open={Boolean(editing)} onClose={() => setEditing(null)} title={`Update ${editing?.title ?? ""}`}>
        {editing ? (
          <div className="space-y-3">
            <ManagementField label="Activity Status">
              <select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value as OperationsScheduleItem["status"] })}
                className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs"
              >
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Delayed">Delayed</option>
                <option value="Completed">Completed</option>
              </select>
            </ManagementField>
            <ManagementField label="Delay Report">
              <input value={editing.delayNote} onChange={(e) => setEditing({ ...editing, delayNote: e.target.value })} placeholder="Optional delay reason..." className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <ManagementField label="Schedule Change Request">
              <input value={editing.changeRequest} onChange={(e) => setEditing({ ...editing, changeRequest: e.target.value })} placeholder="Proposed change for Admin sign-off..." className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <button
              type="button"
              onClick={() => {
                upsertScheduleItem(editing);
                showToast({ title: "Schedule updated & logged" });
                setEditing(null);
              }}
              className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white"
            >
              Save Activity Update
            </button>
          </div>
        ) : null}
      </ManagementModal>
    </OrganizerShell>
  );
}
