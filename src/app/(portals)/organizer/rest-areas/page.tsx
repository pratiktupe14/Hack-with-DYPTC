"use client";

import { BedDouble } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementNotification,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerRestAreasPage() {
  const { restAreas, upsertRestArea } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  return (
    <OrganizerShell
      pageTitle="Rest Areas"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Rest Areas" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Quiet Resting Spaces
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Mattress &amp; Rest Zone Capacity</h2>
      </div>
      <ManagementNotification
        tone="warning"
        title="Important Campus Policy"
        message="Hostel accommodation is NOT provided. Designated indoor resting areas with mattresses/bedding remain proposed and subject to final campus approval."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {restAreas.map((ra) => {
          const free = Math.max(0, ra.mattressCapacity - ra.assignedCount);
          const pct = Math.min(100, Math.round((ra.assignedCount / Math.max(1, ra.mattressCapacity)) * 100));
          return (
            <ManagementCard key={ra.id} className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <BedDouble className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="mgmt-heading text-sm">{ra.name}</h3>
                    <p className="text-[11px] text-[#64748B]">{ra.zone}</p>
                  </div>
                </div>
                <ManagementStatusBadge label={ra.beddingReady ? "Ready" : "Proposed"} />
              </div>

              <p className="text-xs text-[#475569]">{ra.specialNotes}</p>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-[#0F172A]">Occupied: {ra.assignedCount} / {ra.mattressCapacity}</span>
                <span className="text-[#1D4ED8]">{free} available</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
                <div className="h-full rounded-full bg-[#F97316]" style={{ width: `${pct}%` }} />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={free <= 0}
                  onClick={() => {
                    if (ra.assignedCount >= ra.mattressCapacity) {
                      showToast({ title: "Capacity reached!", variant: "error" });
                      return;
                    }
                    upsertRestArea({ ...ra, assignedCount: ra.assignedCount + 1 });
                    showToast({ title: `Assigned 1 mattress in ${ra.name}` });
                  }}
                  className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-45"
                >
                  Allocate +1 Mattress
                </button>
                <button
                  type="button"
                  disabled={ra.assignedCount <= 0}
                  onClick={() => upsertRestArea({ ...ra, assignedCount: Math.max(0, ra.assignedCount - 1) })}
                  className="cursor-pointer rounded-[10px] border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-semibold text-[#475569] disabled:opacity-45"
                >
                  Release -1
                </button>
                <button
                  type="button"
                  onClick={() => upsertRestArea({ ...ra, beddingReady: !ra.beddingReady })}
                  className="cursor-pointer rounded-[10px] border border-[#FED7AA] bg-[#FFF7ED] px-3.5 py-1.5 text-xs font-semibold text-[#C2410C]"
                >
                  {ra.beddingReady ? "Mark Pending" : "Mark Bedding Ready"}
                </button>
              </div>
            </ManagementCard>
          );
        })}
      </div>
    </OrganizerShell>
  );
}
