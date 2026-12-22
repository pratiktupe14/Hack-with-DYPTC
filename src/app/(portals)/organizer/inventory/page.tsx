"use client";

import { useState } from "react";
import { Boxes, Download, Plus } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
} from "@/components/management/management-primitives";

export default function OrganizerInventoryPage() {
  const { inventory, adjustInventory, upsertInventoryItem } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Power");
  const [qty, setQty] = useState(10);
  const [location, setLocation] = useState("Tech Store Room");

  return (
    <OrganizerShell
      pageTitle="Inventory Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Inventory" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Equipment &amp; Assets
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Inventory &amp; Stock Ledger</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              exportRowsToCsv(
                "HWD2027-DEMO-Inventory.csv",
                ["ID", "Item", "Category", "Total", "Available", "Damaged", "Missing", "Location"],
                inventory.map((i) => [i.id, i.name, i.category, i.totalQty, i.availableQty, i.damagedQty, i.missingQty, i.location])
              )
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#1D4ED8]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#1D4ED8]"
          >
            <Download className="h-3.5 w-3.5" />Export CSV
          </button>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />Add Equipment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {inventory.map((item) => (
          <ManagementCard key={item.id} className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                  <Boxes className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">{item.id} · {item.category}</span>
                  <h3 className="mgmt-heading text-sm">{item.name}</h3>
                  <p className="text-[11px] text-[#64748B]">{item.location} · Holder: {item.assignedTo}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 rounded-xl bg-[#F8FAFC] p-3 text-center text-[11px]">
              <div><strong className="block text-base text-[#0F172A]">{item.totalQty}</strong>Total</div>
              <div><strong className="block text-base text-[#15803D]">{item.availableQty}</strong>Avail</div>
              <div><strong className="block text-base text-[#C2410C]">{item.damagedQty}</strong>Damaged</div>
              <div><strong className="block text-base text-[#DC2626]">{item.missingQty}</strong>Missing</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["issue", "return", "damaged", "missing"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    const res = adjustInventory(item.id, mode, 1, `Quick ${mode} action`);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="cursor-pointer rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[11px] font-semibold capitalize text-[#0F172A] hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                >
                  {mode} 1
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#64748B]">Latest: {item.history[0] ?? "Logged"}</p>
          </ManagementCard>
        ))}
      </div>

      <ManagementModal open={addOpen} onClose={() => setAddOpen(false)} title="Add Inventory Item">
        <div className="space-y-3">
          <ManagementField label="Equipment Name *">
            <input value={name} onChange={(e) => setName(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Category">
              <input value={category} onChange={(e) => setCategory(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <ManagementField label="Total Quantity">
              <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value) || 1)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
          </div>
          <ManagementField label="Storage Location">
            <input value={location} onChange={(e) => setLocation(e.target.value)} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <button
            type="button"
            disabled={!name.trim()}
            onClick={() => {
              upsertInventoryItem({
                id: `INV-${Math.floor(10 + Math.random() * 89)}`,
                name: name.trim(),
                category,
                totalQty: qty,
                availableQty: qty,
                damagedQty: 0,
                missingQty: 0,
                assignedTo: "Unassigned",
                location,
                history: [`Initial stock ${qty}`],
              });
              setAddOpen(false);
              setName("");
              showToast({ title: "Inventory item added" });
            }}
            className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white disabled:opacity-45"
          >
            Save Equipment
          </button>
        </div>
      </ManagementModal>
    </OrganizerShell>
  );
}
