"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Eye, Search, Trash2 } from "lucide-react";
import { maskEmail, maskPhone } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminParticipant } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminParticipantsPage() {
  const { participants, upsertParticipant, deleteParticipant } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [query, setQuery] = useState("");
  const [revealPii, setRevealPii] = useState(false);
  const [editing, setEditing] = useState<AdminParticipant | null>(null);

  const duplicateEmails = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of participants) {
      counts.set(p.email.toLowerCase(), (counts.get(p.email.toLowerCase()) ?? 0) + 1);
    }
    return new Set(Array.from(counts.entries()).filter(([, c]) => c > 1).map(([e]) => e));
  }, [participants]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return participants.filter((p) =>
      !q || `${p.id} ${p.fullName} ${p.email} ${p.college} ${p.teamId ?? ""}`.toLowerCase().includes(q)
    );
  }, [participants, query]);

  return (
    <AdminShell pageTitle="Participants" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Participants" }]}>
      <AdminIntro
        eyebrow="Directory & Integrity"
        title="Participant Management"
        description="Masked contact details by default, automatic duplicate email detection, and editable fictional records."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={() => setRevealPii((v) => !v)}>
            {revealPii ? "Mask Demo Contacts" : "Reveal Demo Contacts"}
          </Button>
        }
      />
      <AdminBanner />

      {duplicateEmails.size > 0 ? (
        <div className="flex items-center gap-2 rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/12 px-4 py-2.5 text-xs text-[#DC2626]">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          Duplicate demo email detected: <span className="font-mono">{Array.from(duplicateEmails).join(", ")}</span>
        </div>
      ) : null}

      <AdminCard className="p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, ID, team, college..." className="pl-9" />
        </div>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr>
              <th className="py-2">Participant ID</th>
              <th className="py-2">Name</th>
              <th className="py-2">Contact</th>
              <th className="py-2">College</th>
              <th className="py-2">Team</th>
              <th className="py-2">Check-In</th>
              <th className="py-2">Cert</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filtered.map((p) => {
              const isDup = duplicateEmails.has(p.email.toLowerCase());
              return (
                <tr key={p.id} className={isDup ? "bg-[#EF4444]/[0.06]" : undefined}>
                  <td className="py-3 font-mono text-[#C2410C]">{p.id}</td>
                  <td className="py-3 font-medium text-[#0F172A]">
                    {p.fullName} {isDup ? <AdminBadge label="Duplicate" /> : null}
                  </td>
                  <td className="py-3 font-mono text-[11px] text-[#64748B]">
                    {revealPii ? p.email : maskEmail(p.email)}<br />
                    {revealPii ? p.phone : maskPhone(p.phone)}
                  </td>
                  <td className="py-3 text-[#475569]">{p.college}</td>
                  <td className="py-3 font-mono text-[#1D4ED8]">{p.teamId ?? "Solo"}</td>
                  <td className="py-3"><AdminBadge label={p.checkedIn ? "Checked In" : "Pending"} /></td>
                  <td className="py-3"><AdminBadge label={p.certificateEligible ? "Eligible" : "Locked"} /></td>
                  <td className="py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Button type="button" variant="outline" size="sm" onClick={() => setEditing(p)}><Eye className="h-3.5 w-3.5" /></Button>
                      <Button type="button" variant="outline" size="sm" onClick={() => { deleteParticipant(p.id); showToast({ title: `Removed ${p.id}` }); }}><Trash2 className="h-3.5 w-3.5 text-[#DC2626]" /></Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </AdminCard>

      <Modal open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)} title="Edit Fictional Participant" description={editing?.id ?? ""}>
        {editing ? (
          <div className="space-y-3">
            <Input value={editing.fullName} onChange={(e) => setEditing({ ...editing, fullName: e.target.value })} placeholder="Full Name" />
            <Input value={editing.college} onChange={(e) => setEditing({ ...editing, college: e.target.value })} placeholder="College" />
            <Input value={editing.dietary} onChange={(e) => setEditing({ ...editing, dietary: e.target.value })} placeholder="Dietary" />
            <label className="flex items-center gap-2 text-xs text-[#475569]">
              <input type="checkbox" checked={editing.certificateEligible} onChange={(e) => setEditing({ ...editing, certificateEligible: e.target.checked })} />
              Certificate Eligible
            </label>
            <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { upsertParticipant(editing); setEditing(null); showToast({ title: "Participant updated locally" }); }}>
              Save Demo Record
            </Button>
          </div>
        ) : null}
      </Modal>
    </AdminShell>
  );
}
