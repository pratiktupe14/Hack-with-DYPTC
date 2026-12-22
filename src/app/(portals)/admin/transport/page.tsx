"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { exportRowsToCsv } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Button } from "@/components/ui/button";

export default function AdminTransportPage() {
  const { buses, teams, assignTeamToBus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [selectedTeam, setSelectedTeam] = useState(teams[0]?.id ?? "");

  const exportManifest = () => {
    exportRowsToCsv(
      "HWD2027-DEMO-Transport-Manifest.csv",
      ["Bus #", "Pickup", "Route", "Capacity", "Assigned Teams", "Status"],
      buses.map((b) => [b.busNumber, b.pickupLocation, b.route, b.capacity, b.assignedTeamIds.join(" | "), b.status])
    );
    showToast({ title: "Passenger manifest exported" });
  };

  return (
    <AdminShell pageTitle="Transportation" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Transport" }]}>
      <AdminIntro
        eyebrow="Shuttle Operations"
        title="Transportation Management"
        description="Planned college shuttle routes from Vathar. Overbooking protection enforced locally; exact timings remain TBA."
        actions={<Button variant="outline" size="sm" onClick={exportManifest}><Download className="h-3.5 w-3.5" />Export Manifest</Button>}
      />
      <AdminBanner message="Do not publish unconfirmed bus schedules or phone numbers." />

      <AdminCard className="flex flex-wrap items-center gap-3 p-4">
        <span className="text-xs text-[#475569]">Assign team to a bus:</span>
        <select aria-label="Select team for bus" value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)} className="h-9 rounded border border-input bg-white px-2.5 text-xs text-[#0F172A]">
          {teams.map((t) => <option key={t.id} value={t.id}>{t.id} — {t.name} ({t.memberIds.length} pax)</option>)}
        </select>
      </AdminCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {buses.map((b) => {
          const seatsUsed = b.assignedTeamIds.reduce(
            (sum, tid) => sum + (teams.find((t) => t.id === tid)?.memberIds.length ?? 1),
            0
          );
          return (
            <AdminCard key={b.id} className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{b.busNumber}</h3>
                <AdminBadge label={b.status} />
              </div>
              <p className="text-xs text-[#475569]">Pickup: {b.pickupLocation} · {b.reportingTime}</p>
              <p className="text-xs text-[#64748B]">{b.route}</p>
              <p className="font-mono text-xs text-[#1D4ED8]">
                Seats: {seatsUsed} / {b.capacity} · Teams: {b.assignedTeamIds.join(", ") || "None"}
              </p>
              <Button
                size="sm"
                className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]"
                onClick={() => {
                  const res = assignTeamToBus(b.id, selectedTeam);
                  showToast({ title: res.ok ? "Team Assigned" : "Blocked", description: res.message, variant: res.ok ? "default" : "error" });
                }}
              >
                Assign Selected Team
              </Button>
            </AdminCard>
          );
        })}
      </div>
    </AdminShell>
  );
}
