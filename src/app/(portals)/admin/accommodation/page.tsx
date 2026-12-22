"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export default function AdminAccommodationPage() {
  const { restAreas, upsertRestArea } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [zone, setZone] = useState("");
  const [cap, setCap] = useState(60);

  return (
    <AdminShell pageTitle="Rest Areas" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Rest Areas" }]}>
      <AdminIntro
        eyebrow="No Hostel Accommodation"
        title="Rest Areas & Mattress Allocation"
        description="The college does NOT provide hostel accommodation. This module manages proposed indoor rest zones and mattresses only."
        actions={<Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />Add Rest Zone</Button>}
      />
      <AdminBanner message="Hostel accommodation is NOT available. Proposed resting spaces remain subject to campus approval." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {restAreas.map((ra) => (
          <AdminCard key={ra.id} accent="cyan" className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{ra.name}</h3>
              <AdminBadge label={ra.beddingReady ? "Bedding Ready" : "Proposed"} />
            </div>
            <p className="text-xs text-[#64748B]">Zone: {ra.zone}</p>
            <p className="font-mono text-xs text-[#1D4ED8]">
              Mattresses Assigned: {ra.assignedCount} / {ra.mattressCapacity} (Available: {Math.max(0, ra.mattressCapacity - ra.assignedCount)})
            </p>
            <p className="text-xs text-[#475569]">{ra.specialNotes}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => upsertRestArea({ ...ra, beddingReady: !ra.beddingReady })}>
                Toggle Bedding Status
              </Button>
              <Button size="sm" variant="outline" disabled={ra.assignedCount >= ra.mattressCapacity} onClick={() => upsertRestArea({ ...ra, assignedCount: ra.assignedCount + 5 })}>
                +5 Assign
              </Button>
            </div>
          </AdminCard>
        ))}
      </div>

      <Modal open={open} onOpenChange={setOpen} title="Add Proposed Rest Area">
        <div className="space-y-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Zone name *" />
          <Input value={zone} onChange={(e) => setZone(e.target.value)} placeholder="Building / Wing" />
          <Input type="number" value={cap} onChange={(e) => setCap(Number(e.target.value))} placeholder="Mattress capacity" />
          <Button className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" disabled={!name.trim()} onClick={() => {
            upsertRestArea({ id: `RA-${Date.now().toString().slice(-3)}`, name: name.trim(), zone: zone || "TBA", mattressCapacity: cap, assignedCount: 0, beddingReady: false, specialNotes: "Proposed indoor resting space only." });
            setOpen(false); setName(""); setZone("");
            showToast({ title: "Rest zone added" });
          }}>Save Zone</Button>
        </div>
      </Modal>
    </AdminShell>
  );
}
