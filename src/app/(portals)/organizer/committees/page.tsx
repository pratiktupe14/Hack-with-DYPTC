"use client";

import { useState } from "react";
import { Edit3, Network, Users } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { CommitteeUnit } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerCommitteesPage() {
  const { committees, upsertCommittee, canOrganizer } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [editing, setEditing] = useState<CommitteeUnit | null>(null);
  const canEdit = canOrganizer("edit");

  return (
    <OrganizerShell
      pageTitle="Committee Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Committees" }]}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            E-Cell DYPTC Hierarchy
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">14 Organizational Committees</h2>
          <p className="text-xs text-[#475569] sm:text-sm">
            Reporting structure, head/co-head placeholder slots, workload progress, and departmental permissions.
          </p>
        </div>
        <ManagementStatusBadge label={`${committees.length} Units`} />
      </div>

      <ManagementNotification
        tone="info"
        title="Placeholder Roster"
        message="Official names remain TBA pending E-Cell confirmation. Edit progress or responsibilities locally."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {committees.map((c) => (
          <ManagementCard key={c.id} className="flex flex-col justify-between gap-4 p-5">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                    <Network className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="mgmt-heading text-sm">{c.name}</h3>
                    <p className="text-[10px] text-[#64748B]">Reports to: {c.reportsTo}</p>
                  </div>
                </div>
                <ManagementStatusBadge label={c.permissionsLabel} />
              </div>

              <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 text-[11px] text-[#475569]">
                <p><strong className="text-[#0F172A]">Head:</strong> {c.headName}</p>
                <p><strong className="text-[#0F172A]">Co-Head:</strong> {c.coHeadName}</p>
                <p className="mt-1 flex items-center gap-1 text-[#1D4ED8]">
                  <Users className="h-3 w-3" /> {c.memberCount} planned member(s)
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[#475569]">{c.responsibilities}</p>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span className="text-[#475569]">Readiness Progress</span>
                  <span className="text-[#1D4ED8]">{c.progressPct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#F97316]"
                    style={{ width: `${c.progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={!canEdit}
              onClick={() => setEditing(c)}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/30 bg-white px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] disabled:opacity-45"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {canEdit ? "Edit Allocation" : "View Only (RBAC)"}
            </button>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Edit ${editing?.name ?? ""}`}
      >
        {editing ? (
          <div className="space-y-3">
            <ManagementField label="Head Slot">
              <input
                value={editing.headName}
                onChange={(e) => setEditing({ ...editing, headName: e.target.value })}
                className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs"
              />
            </ManagementField>
            <ManagementField label="Responsibilities">
              <textarea
                rows={3}
                value={editing.responsibilities}
                onChange={(e) => setEditing({ ...editing, responsibilities: e.target.value })}
                className="w-full rounded-[10px] border border-[#CBD5E1] p-3 text-xs"
              />
            </ManagementField>
            <ManagementField label={`Progress (${editing.progressPct}%)`}>
              <input
                type="range"
                min={0}
                max={100}
                value={editing.progressPct}
                onChange={(e) => setEditing({ ...editing, progressPct: Number(e.target.value) })}
                className="w-full accent-[#1D4ED8]"
              />
            </ManagementField>
            <button
              type="button"
              onClick={() => {
                upsertCommittee(editing);
                setEditing(null);
                showToast({ title: `${editing.name} updated` });
              }}
              className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
            >
              Save Committee
            </button>
          </div>
        ) : null}
      </ManagementModal>
    </OrganizerShell>
  );
}
