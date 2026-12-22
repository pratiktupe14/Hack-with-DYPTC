"use client";

import { useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { IncidentCategory, OperationsIncident } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

const CATEGORIES: IncidentCategory[] = [
  "Technical issues",
  "Internet problems",
  "Power problems",
  "Venue issues",
  "Food issues",
  "Transportation issues",
  "Medical assistance",
  "Safety concerns",
  "Lost and found",
];

export default function OrganizerIncidentsPage() {
  const { incidents, upsertIncident, updateIncidentStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: "Technical issues" as IncidentCategory,
    priority: "High" as OperationsIncident["priority"],
    location: "Main Academic Block",
    assignedTo: "Operations Team",
    description: "",
  });

  const critical = incidents.filter((i) => i.priority === "Critical" && i.status !== "Resolved" && i.status !== "Closed");

  return (
    <OrganizerShell
      pageTitle="Incident Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Incidents" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Escalation Desk
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Operational Incident Log</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C]"
        >
          <Plus className="h-3.5 w-3.5" />
          Report Incident
        </button>
      </div>

      {critical.length > 0 ? (
        <ManagementNotification
          tone="error"
          title={`${critical.length} Critical Alert(s)`}
          message={critical.map((c) => `${c.id}: ${c.title} (${c.location})`).join(" | ")}
        />
      ) : null}

      <div className="space-y-3">
        {incidents.map((inc) => (
          <ManagementCard key={inc.id} className="space-y-3 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <AlertTriangle className={`h-4 w-4 ${inc.priority === "Critical" ? "text-[#DC2626]" : "text-[#F97316]"}`} />
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">{inc.id}</span>
                  <ManagementStatusBadge label={inc.priority} />
                  <ManagementStatusBadge label={inc.status} />
                </div>
                <h3 className="mgmt-heading text-sm">{inc.title}</h3>
                <p className="text-[11px] text-[#64748B]">
                  {inc.category} · {inc.location} · Assigned: {inc.assignedTo}
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#64748B]">{inc.reportedAt}</span>
            </div>

            <p className="text-xs text-[#475569]">{inc.description}</p>
            {inc.resolutionNotes ? (
              <p className="rounded-lg bg-[#F8FAFC] p-2.5 text-xs text-[#0F172A]">
                <strong>Resolution Note:</strong> {inc.resolutionNotes}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              {(["In Progress", "Escalated", "Resolved", "Closed"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    updateIncidentStatus(inc.id, st, `Updated to ${st} by Organizer (Demo)`);
                    showToast({ title: `${inc.id} marked ${st}` });
                  }}
                  className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF]"
                >
                  {st}
                </button>
              ))}
            </div>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal open={open} onClose={() => setOpen(false)} title="Report Operational Incident">
        <div className="space-y-3">
          <ManagementField label="Incident Title *">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Category">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as IncidentCategory })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </ManagementField>
            <ManagementField label="Priority">
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as OperationsIncident["priority"] })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                <option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option><option value="Critical">Critical</option>
              </select>
            </ManagementField>
          </div>
          <ManagementField label="Location">
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <ManagementField label="Description">
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-[10px] border border-[#CBD5E1] p-2.5 text-xs" />
          </ManagementField>
          <button
            type="button"
            disabled={!form.title.trim()}
            onClick={() => {
              upsertIncident({
                id: `INC-${Math.floor(210 + Math.random() * 780)}`,
                ...form,
                status: "Open",
                resolutionNotes: "",
                reportedAt: new Date().toISOString().slice(0, 16).replace("T", " ") + " IST",
                history: ["Reported by Organizer (Demo)"],
              });
              setOpen(false);
              setForm((p) => ({ ...p, title: "", description: "" }));
              showToast({ title: "Incident logged & alert updated" });
            }}
            className="w-full cursor-pointer rounded-[10px] bg-[#DC2626] py-2 text-xs font-semibold text-white disabled:opacity-45"
          >
            Submit Incident
          </button>
        </div>
      </ManagementModal>
    </OrganizerShell>
  );
}
