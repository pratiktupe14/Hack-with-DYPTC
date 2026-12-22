"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";
import { DEMO_TOTAL_TABLES } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminTeam } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementMetricCard,
  ManagementModal,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerVenuePage() {
  const { teams, assignTeamFinaleSpace } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [editing, setEditing] = useState<AdminTeam | null>(null);
  const [building, setBuilding] = useState("Main Academic Block");
  const [room, setRoom] = useState("Hall A");
  const [table, setTable] = useState("T-01");
  const [powerNeeds, setPowerNeeds] = useState("Standard");

  const allocatedCount = teams.filter((t) => t.assignedTable && t.assignedTable !== "TBA").length;

  const openEdit = (t: AdminTeam) => {
    setEditing(t);
    setBuilding(t.assignedBuilding === "TBA" ? "Main Academic Block" : t.assignedBuilding);
    setRoom(t.assignedRoom === "TBA" ? "Hall A" : t.assignedRoom);
    setTable(t.assignedTable === "TBA" ? "T-05" : t.assignedTable);
    setPowerNeeds(t.powerNeeds);
  };

  return (
    <OrganizerShell
      pageTitle="Venue & Tables"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Venue & Tables" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Campus Seating
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Venue, Rooms &amp; Table Allocation</h2>
        <p className="text-xs text-[#475569]">
          Allocating room &amp; table for DEMO-TEAM-407 immediately syncs to the Participant Dashboard Grand Finale view.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ManagementMetricCard label="Total Demo Tables" value={DEMO_TOTAL_TABLES} icon={<Building2 className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Assigned Tables" value={allocatedCount} tone="orange" />
        <ManagementMetricCard label="Available Tables" value={Math.max(0, DEMO_TOTAL_TABLES - allocatedCount)} tone="green" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {teams.map((t) => (
          <ManagementCard key={t.id} className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">{t.id}</span>
                <h3 className="mgmt-heading text-sm">{t.name}</h3>
                <p className="text-[11px] text-[#64748B]">{t.memberIds.length} member(s) · Power: {t.powerNeeds}</p>
              </div>
              <ManagementStatusBadge label={t.assignedTable === "TBA" ? "Pending" : "Assigned"} />
            </div>
            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3 font-mono text-xs text-[#0F172A]">
              {t.assignedBuilding} · {t.assignedRoom} · Table {t.assignedTable}
            </div>
            <button
              type="button"
              onClick={() => openEdit(t)}
              className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
            >
              Allocate / Update Space
            </button>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Allocate Space — ${editing?.name ?? ""}`}
      >
        <div className="space-y-3">
          <ManagementField label="Building">
            <input value={building} onChange={(e) => setBuilding(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Room / Lab">
              <input value={room} onChange={(e) => setRoom(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <ManagementField label="Table ID">
              <input value={table} onChange={(e) => setTable(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 font-mono text-xs" />
            </ManagementField>
          </div>
          <ManagementField label="Equipment / Power Requirements">
            <input value={powerNeeds} onChange={(e) => setPowerNeeds(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <button
            type="button"
            onClick={() => {
              if (!editing) return;
              assignTeamFinaleSpace(editing.id, building, room, table, powerNeeds);
              showToast({ title: `${editing.name} assigned to ${room} · ${table} (synced!)` });
              setEditing(null);
            }}
            className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white"
          >
            Save &amp; Sync Allocation
          </button>
        </div>
      </ManagementModal>
    </OrganizerShell>
  );
}
