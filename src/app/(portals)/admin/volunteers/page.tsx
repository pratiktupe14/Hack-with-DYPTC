"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { VolunteerDutyCategory } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const DUTIES: VolunteerDutyCategory[] = [
  "Registration desk",
  "Technical support",
  "Hospitality",
  "Food distribution",
  "Transportation",
  "Venue coordination",
  "Photography",
  "Stage management",
  "Crowd management",
];

export default function AdminVolunteersPage() {
  const { volunteers, upsertVolunteer, toggleVolunteerAttendance } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [duty, setDuty] = useState<VolunteerDutyCategory>("Registration desk");
  const [location, setLocation] = useState("Main Atrium");

  return (
    <AdminShell pageTitle="Volunteer Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Volunteers" }]}>
      <AdminIntro
        eyebrow="Field Crew"
        title="Volunteer Management"
        description="Assign shifts, locations, and duties across all 9 operational categories with attendance tracking."
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Volunteer Slot</Button>}
      />
      <AdminBanner />

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">ID</th><th className="py-2">Name</th><th className="py-2">Duty</th><th className="py-2">Location</th><th className="py-2">Shift</th><th className="py-2">Attendance</th><th className="py-2 text-right">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {volunteers.map((v) => (
              <tr key={v.id}>
                <td className="py-3 font-mono text-[#C2410C]">{v.id}</td>
                <td className="py-3 font-medium text-[#0F172A]">{v.name}</td>
                <td className="py-3 text-[#475569]">{v.duty}</td>
                <td className="py-3 text-[#64748B]">{v.location}</td>
                <td className="py-3 font-mono text-[10px]">{v.shift}</td>
                <td className="py-3"><AdminBadge label={v.present ? "Present" : "Absent"} /></td>
                <td className="py-3 text-right">
                  <Button size="sm" variant="outline" onClick={() => { toggleVolunteerAttendance(v.id); showToast({ title: `${v.id} attendance toggled` }); }}>
                    <Check className="h-3.5 w-3.5" />{v.present ? "Mark Absent" : "Mark Present"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={open} onOpenChange={setOpen} title="Add Volunteer Slot">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Volunteer slot name *" />
          <select value={duty} onChange={(e) => setDuty(e.target.value as VolunteerDutyCategory)} className="h-9 w-full rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
            {DUTIES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Reporting location" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!name.trim()} onClick={() => {
            upsertVolunteer({ id: `DEMO-VOL-${Date.now().toString().slice(-3)}`, name: name.trim(), department: "Engineering", duty, location, shift: "Shift A (Timing TBA)", coordinator: "Ops Lead", present: false, taskCompleted: false });
            setOpen(false); setName("");
            showToast({ title: "Volunteer slot created" });
          }}>Save Slot</Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
