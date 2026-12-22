"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBanner, AdminCard, AdminIntro, AdminKpi } from "@/components/admin/admin-primitives";
import { IsoQrCode } from "@/components/shared/iso-qr-code";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminFoodPage() {
  const { meals, participants, mealRedemptions, redeemMeal } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [participantId, setParticipantId] = useState(participants[0]?.id ?? "");
  const [mealId, setMealId] = useState(meals[0]?.id ?? "meal-bf");

  const dietaryCounts = participants.reduce<Record<string, number>>((acc, p) => {
    acc[p.dietary] = (acc[p.dietary] ?? 0) + 1;
    return acc;
  }, {});

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    const res = redeemMeal(participantId, mealId);
    showToast({ title: res.ok ? "Meal Redeemed (Demo)" : "Duplicate Blocked", description: res.message, variant: res.ok ? "default" : "error" });
  };

  return (
    <AdminShell pageTitle="Food & Meals" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Food" }]}>
      <AdminIntro
        eyebrow="Hospitality Control"
        title="Food & Meal Distribution"
        description="Track meal counts, dietary preferences, ISO QR coupons, and duplicate-safe redemptions."
        actions={
          <Button variant="outline" size="sm" onClick={() => exportRowsToCsv("HWD2027-DEMO-Food.csv", ["Meal", "Planned", "Redeemed", "Remaining", "Schedule"], meals.map((m) => [m.meal, m.plannedCount, m.redeemedCount, m.plannedCount - m.redeemedCount, m.scheduleLabel]))}>
            <Download className="h-3.5 w-3.5" />Export Food Plan
          </Button>
        }
      />
      <AdminBanner />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {meals.map((m) => (
          <AdminKpi key={m.id} label={m.meal} value={`${m.redeemedCount} / ${m.plannedCount}`} hint={`Remaining: ${m.plannedCount - m.redeemedCount}`} accent="#F97316" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <AdminCard accent="cyan" className="space-y-4 p-5 lg:col-span-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Redeem Demo Meal Coupon</h3>
          <form onSubmit={handleRedeem} className="space-y-3">
            <Input value={participantId} onChange={(e) => setParticipantId(e.target.value)} placeholder="DEMO-PART-2027-014" />
            <select value={mealId} onChange={(e) => setMealId(e.target.value)} className="h-9 w-full rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
              {meals.map((m) => <option key={m.id} value={m.id}>{m.meal}</option>)}
            </select>
            <Button type="submit" className="w-full bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]">Record Redemption</Button>
          </form>
          <div className="flex items-center gap-3 border-t border-[#E2E8F0] pt-3">
            <IsoQrCode value={`DEMO-MEAL|${participantId}|${mealId}`} size={82} />
            <p className="text-[11px] text-[#64748B]">
              Live demo meal coupon QR token:<br />
              <span className="font-mono text-[#1D4ED8]">{`DEMO-MEAL|${participantId}|${mealId}`}</span>
            </p>
          </div>
        </AdminCard>

        <AdminCard className="space-y-3 p-5 lg:col-span-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Dietary Tally &amp; Recent Redemptions</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(dietaryCounts).map(([k, v]) => (
              <span key={k} className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-[10px] text-[#475569]">
                {k}: {v}
              </span>
            ))}
          </div>
          <ul className="space-y-1.5 pt-2 text-xs text-[#64748B]">
            {mealRedemptions.slice(0, 6).map((r) => (
              <li key={r.id} className="rounded border border-[#F1F5F9] bg-white px-3 py-2 font-mono text-[10px]">
                {r.participantId} · {r.mealId} · {r.timestamp}
              </li>
            ))}
          </ul>
        </AdminCard>
      </div>
    </AdminShell>
  );
}
