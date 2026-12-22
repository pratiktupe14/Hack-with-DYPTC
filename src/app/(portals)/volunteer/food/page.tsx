"use client";

import { useState } from "react";
import { Utensils } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro, VolKpi } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerFoodPage() {
  const { meals, participants, mealRedemptions, volunteers, volunteerPreferences, redeemMeal } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const me = volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ?? volunteers[0];
  const canRedeem = me ? VOLUNTEER_DEPT_PERMISSIONS[me.duty].canRedeemFood : false;
  const [pid, setPid] = useState(participants[0]?.id ?? "");
  const [mealId, setMealId] = useState(meals[0]?.id ?? "");
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <VolunteerShell
      pageTitle="Food Distribution"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Food" }]}
    >
      <VolIntro
        eyebrow="Hospitality Counter"
        title="Food &amp; Refreshments Desk"
        description="Duplicate meal redemption is blocked automatically and synced with Organizer & Admin counts."
      />
      <VolBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {meals.map((m) => (
          <VolKpi
            key={m.id}
            label={m.meal}
            value={`${m.redeemedCount}/${m.plannedCount}`}
            hint={`Left: ${m.plannedCount - m.redeemedCount}`}
            tone="blue"
          />
        ))}
      </div>

      <VolCard accent="red" className="space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-white">
            <Utensils className="h-4 w-4 text-[#EF4444]" />
            Redeem Meal Coupon
          </h3>
          {!canRedeem ? <VolBadge label={`RBAC Locked: ${me?.duty ?? "Dept"}`} /> : null}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select disabled={!canRedeem} value={pid} onChange={(e) => setPid(e.target.value)} className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white disabled:opacity-45">
            {participants.map((p) => (
              <option key={p.id} value={p.id}>{p.id} — {p.fullName} ({p.dietary})</option>
            ))}
          </select>
          <select disabled={!canRedeem} value={mealId} onChange={(e) => setMealId(e.target.value)} className="h-10 rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white disabled:opacity-45">
            {meals.map((m) => (
              <option key={m.id} value={m.id}>{m.meal}</option>
            ))}
          </select>
          <button
            type="button"
            disabled={!canRedeem}
            onClick={() => {
              const res = redeemMeal(pid, mealId);
              setFeedback(res.message);
              showToast({ title: res.message, variant: res.ok ? "default" : "error" });
            }}
            className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:opacity-45"
          >
            Redeem Coupon
          </button>
        </div>
        {feedback ? (
          <p className="rounded-lg border border-[#3B82F6]/35 bg-[#2563EB]/12 p-2.5 font-mono text-xs text-[#BFDBFE]">
            {feedback}
          </p>
        ) : null}
      </VolCard>

      <VolCard className="p-5">
        <h3 className="mb-3 font-heading text-sm font-semibold text-white">
          Recent Redemptions ({mealRedemptions.length})
        </h3>
        <div className="divide-y divide-white/5 text-xs">
          {mealRedemptions.slice(0, 8).map((r) => (
            <div key={r.id} className="flex flex-wrap justify-between gap-2 py-2">
              <span className="font-mono text-[#60A5FA]">{r.participantId}</span>
              <span className="text-[#CBD5E1]">{meals.find((m) => m.id === r.mealId)?.meal ?? r.mealId}</span>
              <span className="font-mono text-[10px] text-[#94A3B8]">{r.timestamp}</span>
            </div>
          ))}
        </div>
      </VolCard>
    </VolunteerShell>
  );
}
