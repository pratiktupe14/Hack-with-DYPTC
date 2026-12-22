"use client";

import { useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { IncidentCategory, OperationsIncident } from "@/types/admin";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";
import { Textarea } from "@/components/ui/textarea";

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

export default function VolunteerIncidentsPage() {
  const { incidents, upsertIncident, updateIncidentStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<IncidentCategory>("Technical issues");
  const [priority, setPriority] = useState<OperationsIncident["priority"]>("High");
  const [location, setLocation] = useState("Main Atrium");
  const [desc, setDesc] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    upsertIncident({
      id: `INC-${Math.floor(300 + Math.random() * 699)}`,
      title: title.trim(),
      category,
      priority,
      location,
      assignedTo: "Operations Team",
      status: "Open",
      description: desc.trim() || "Reported from Volunteer Portal field crew.",
      resolutionNotes: "",
      reportedAt: new Date().toISOString().slice(0, 16).replace("T", " ") + " IST",
      history: ["Reported by Volunteer (Demo)"],
    });
    setTitle("");
    setDesc("");
    showToast({ title: "Incident escalated to Organizer & Admin!" });
  };

  return (
    <VolunteerShell
      pageTitle="Incident Reporting"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Incidents" }]}
    >
      <VolIntro
        eyebrow="Field Escalation"
        title="Report &amp; Track Incidents"
        description="Immediate reporting for power, Wi-Fi, medical, safety, food, or transport issues — synced straight to Organizer & Admin alerts."
      />
      <VolBanner />

      <VolCard accent="red" className="p-5">
        <form onSubmit={submit} className="space-y-3">
          <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-white">
            <Plus className="h-4 w-4 text-[#EF4444]" />Quick Field Incident Report
          </h3>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Short issue title (required)"
            className="h-10 w-full rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white"
          />
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <select value={category} onChange={(e) => setCategory(e.target.value as IncidentCategory)} className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value as OperationsIncident["priority"])} className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white">
              <option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option><option value="Critical">Critical</option>
            </select>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white" />
          </div>
          <Textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Details for operations crew..." />
          <button type="submit" disabled={!title.trim()} className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45">
            Submit Incident Alert
          </button>
        </form>
      </VolCard>

      <div className="space-y-3">
        {incidents.map((inc) => (
          <VolCard key={inc.id} className="space-y-2.5 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
              <span className="font-mono text-xs text-[#60A5FA]">{inc.id}</span>
              <VolBadge label={inc.priority} />
              <VolBadge label={inc.status} />
            </div>
            <h4 className="font-heading text-sm font-semibold text-white">{inc.title}</h4>
            <p className="text-xs text-[#CBD5E1]">{inc.category} · {inc.location}</p>
            <div className="flex flex-wrap gap-2">
              {(["In Progress", "Resolved"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => updateIncidentStatus(inc.id, st, `Field crew set ${st}`)}
                  className="cursor-pointer rounded-lg border border-white/15 px-2.5 py-1 text-[11px] text-[#CBD5E1] hover:bg-white/10"
                >
                  Mark {st}
                </button>
              ))}
            </div>
          </VolCard>
        ))}
      </div>
    </VolunteerShell>
  );
}
