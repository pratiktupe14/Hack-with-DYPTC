"use client";

import { useState } from "react";
import { Utensils } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementMetricCard,
  ManagementNotification,
} from "@/components/management/management-primitives";

export default function OrganizerFoodPage() {
  const { meals, participants, mealRedemptions, redeemMeal } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [participantId, setParticipantId] = useState(participants[0]?.id ?? "");
  const [mealId, setMealId] = useState(meals[0]?.id ?? "");
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <OrganizerShell
      pageTitle="Food & Meals"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Food & Meals" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Catering Counters
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Meal Distribution &amp; Coupon Scan</h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {meals.map((m) => (
          <ManagementMetricCard
            key={m.id}
            label={m.meal}
            value={`${m.redeemedCount} / ${m.plannedCount}`}
            hint={`Remaining: ${Math.max(0, m.plannedCount - m.redeemedCount)}`}
            icon={<Utensils className="h-4 w-4" />}
            tone="orange"
          />
        ))}
      </div>

      <ManagementCard className="space-y-4 p-5">
        <h3 className="mgmt-heading text-sm">QR Meal Redemption (Duplicate Blocked)</h3>
        <div className="flex flex-wrap gap-3">
          <select
            aria-label="Participant for meal coupon"
            value={participantId}
            onChange={(e) => setParticipantId(e.target.value)}
            className="h-10 rounded-[10px] border border-[#CBD5E1] bg-white px-3 text-xs"
          >
            {participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} — {p.fullName} ({p.dietary})
              </option>
            ))}
          </select>
          <select
            aria-label="Meal session"
            value={mealId}
            onChange={(e) => setMealId(e.target.value)}
            className="h-10 rounded-[10px] border border-[#CBD5E1] bg-white px-3 text-xs"
          >
            {meals.map((m) => (
              <option key={m.id} value={m.id}>{m.meal}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              const res = redeemMeal(participantId, mealId);
              setMsg(res.message);
              showToast({ title: res.message, variant: res.ok ? "default" : "error" });
            }}
            className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
          >
            Redeem Meal Coupon
          </button>
        </div>
        {msg ? <ManagementNotification tone="info" message={msg} /> : null}
      </ManagementCard>

      <ManagementCard className="p-5">
        <h3 className="mgmt-heading mb-3 text-sm">Recent Redemptions ({mealRedemptions.length})</h3>
        <div className="divide-y divide-[#F1F5F9] text-xs">
          {mealRedemptions.slice(0, 10).map((r) => (
            <div key={r.id} className="flex flex-wrap justify-between gap-2 py-2">
              <span className="font-mono text-[#1D4ED8]">{r.participantId}</span>
              <span className="text-[#475569]">{meals.find((m) => m.id === r.mealId)?.meal ?? r.mealId}</span>
              <span className="font-mono text-[11px] text-[#64748B]">{r.timestamp}</span>
            </div>
          ))}
        </div>
      </ManagementCard>
    </OrganizerShell>
  );
}
