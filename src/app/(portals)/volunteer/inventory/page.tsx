"use client";

import { Boxes } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerInventoryPage() {
  const { inventory, volunteers, volunteerPreferences, adjustInventory } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const me = volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ?? volunteers[0];
  const canInventory = me ? VOLUNTEER_DEPT_PERMISSIONS[me.duty].canManageInventory : false;

  return (
    <VolunteerShell
      pageTitle="Inventory"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Inventory" }]}
    >
      <VolIntro
        eyebrow="Field Equipment"
        title="Inventory Check-Out &amp; Return"
        description="Issue, return, or flag damaged/missing items. Stock bounds are enforced and synced with Organizer & Admin."
      />
      <VolBanner />

      {!canInventory ? <VolBadge label={`RBAC Locked: ${me?.duty ?? "Dept"} (View Only — requires Tech/Hospitality/Venue/Stage dept)`} /> : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {inventory.map((item) => (
          <VolCard key={item.id} className="space-y-3 p-5">
            <div className="flex items-start gap-2.5">
              <Boxes className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
              <div>
                <p className="font-mono text-[10px] text-[#60A5FA]">{item.id} · {item.location}</p>
                <h3 className="font-heading text-sm font-semibold text-white">{item.name}</h3>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 rounded-xl bg-[#060A18]/80 p-3 text-center font-mono text-[10px] text-[#94A3B8]">
              <div><strong className="block text-sm text-white">{item.totalQty}</strong>Tot</div>
              <div><strong className="block text-sm text-[#60A5FA]">{item.availableQty}</strong>Avail</div>
              <div><strong className="block text-sm text-[#FCD34D]">{item.damagedQty}</strong>Dmg</div>
              <div><strong className="block text-sm text-[#FCA5A5]">{item.missingQty}</strong>Miss</div>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["issue", "return", "damaged", "missing"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={!canInventory}
                  onClick={() => {
                    const res = adjustInventory(item.id, m, 1, `Field ${m} by volunteer`);
                    showToast({ title: res.message, variant: res.ok ? "default" : "error" });
                  }}
                  className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold capitalize text-white hover:border-[#DC2626]/60 hover:bg-[#DC2626]/20 disabled:opacity-45"
                >
                  {m} 1
                </button>
              ))}
            </div>
          </VolCard>
        ))}
      </div>
    </VolunteerShell>
  );
}
