"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";

export default function AdminActivityLogsPage() {
  const activityLogs = useCommandStore((s) => s.activityLogs);
  const [query, setQuery] = useState("");
  const [moduleFilter, setModuleFilter] = useState("All");

  const modules = useMemo(() => ["All", ...new Set(activityLogs.map((l) => l.module))], [activityLogs]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activityLogs.filter((l) => {
      if (moduleFilter !== "All" && l.module !== moduleFilter) return false;
      if (q && !`${l.module} ${l.action} ${l.recordId} ${l.reason} ${l.actor}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [activityLogs, query, moduleFilter]);

  return (
    <AdminShell pageTitle="Activity Logs" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Activity Logs" }]}>
      <AdminIntro
        eyebrow="Demonstration History"
        title="Administrative Activity Logs"
        description="Automatically captures local demo mutations. Note: local browser logs are NOT tamper-proof production audit records."
      />
      <AdminBanner message="Demonstration history only — server-side immutable audit logging requires backend integration." />

      <AdminCard className="flex flex-col gap-3 p-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search action, record ID, reason..." className="pl-9" />
        </div>
        <select aria-label="Filter module" value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="h-10 rounded border border-input bg-white px-3 text-xs text-[#0F172A]">
          {modules.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </AdminCard>

      <AdminCard className="overflow-x-auto p-4">
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase">
            <tr><th className="py-2">Timestamp</th><th className="py-2">Actor</th><th className="py-2">Module</th><th className="py-2">Action</th><th className="py-2">Record</th><th className="py-2">Change</th><th className="py-2">Reason</th></tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {filtered.map((l) => (
              <tr key={l.id}>
                <td className="py-2.5 font-mono text-[10px] text-[#64748B]">{l.timestamp}</td>
                <td className="py-2.5 text-[#475569]">{l.actor} <span className="font-mono text-[10px] text-[#C2410C]">({l.role})</span></td>
                <td className="py-2.5"><AdminBadge label={l.module} /></td>
                <td className="py-2.5 font-medium text-[#0F172A]">{l.action}</td>
                <td className="py-2.5 font-mono text-[#1D4ED8]">{l.recordId}</td>
                <td className="py-2.5 text-[#475569]">{l.previousValue} → {l.updatedValue}</td>
                <td className="py-2.5 text-[#64748B]">{l.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </AdminCard>
    </AdminShell>
  );
}
