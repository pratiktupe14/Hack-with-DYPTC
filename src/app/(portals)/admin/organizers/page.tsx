"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminOrganizer } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminOrganizersPage() {
  const { organizers, upsertOrganizer } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [committee, setCommittee] = useState<AdminOrganizer["committee"]>("Event & Operations");
  const [task, setTask] = useState("");

  return (
    <AdminShell pageTitle="Organizer Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Organizers" }]}>
      <AdminIntro
        eyebrow="E-Cell DYPTC Committees"
        title="Organizer Management"
        description="Track faculty coordinators, executive leadership, committees, assigned tasks, deadlines, and permission roles."
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Role Slot</Button>}
      />
      <AdminBanner />

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Member Slot</th><th className="py-2">Role</th><th className="py-2">Committee</th><th className="py-2">Task</th><th className="py-2">Permission</th><th className="py-2">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {organizers.map((o) => (
              <tr key={o.id}>
                <td className="py-3 font-medium text-[#0F172A]">{o.name}</td>
                <td className="py-3 text-[#C2410C]">{o.role}</td>
                <td className="py-3 text-[#475569]">{o.committee}</td>
                <td className="py-3 text-[#64748B]">{o.task}</td>
                <td className="py-3 font-mono text-[10px] text-[#1D4ED8]">{o.permissionRole}</td>
                <td className="py-3"><AdminBadge label={o.taskStatus} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={open} onOpenChange={setOpen} title="Add Committee Member Slot">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name / Slot *" />
          <Input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role (e.g., Vice President)" />
          <select value={committee} onChange={(e) => setCommittee(e.target.value as AdminOrganizer["committee"])} className="h-9 w-full rounded border border-input bg-white px-2 text-xs text-[#0F172A]">
            {["Faculty Coordinators", "Executive Leadership", "Technical Committee", "Event & Operations", "Finance & Sponsorship", "Marketing & Design", "Startup & Corporate Relations", "Community & Alumni"].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <Input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Assigned task" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!name.trim()} onClick={() => {
            upsertOrganizer({ id: `DEMO-ORG-${Date.now().toString().slice(-3)}`, name: name.trim(), role: role || "Member", department: "Engineering", committee, task: task || "Pending assignment", deadline: "TBA", taskStatus: "Pending", permissionRole: "Organizer" });
            setOpen(false); setName(""); setRole(""); setTask("");
            showToast({ title: "Organizer slot added" });
          }}>Save Slot</Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
