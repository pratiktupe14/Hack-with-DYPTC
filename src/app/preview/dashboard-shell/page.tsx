"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { Layers, ShieldCheck, Users } from "lucide-react";
import type { ApplicationStatus, PortalRole } from "@/types/event";
import { PORTAL_CONFIGS } from "@/config/portals";
import { DashboardLayout } from "@/components/portals/dashboard-layout";
import { StatCard } from "@/components/portals/stat-card";
import { ChartContainer } from "@/components/portals/chart-container";
import { StatusIndicator } from "@/components/portals/status-indicator";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";

const ROLES: PortalRole[] = [
  "participant",
  "admin",
  "judge",
  "organizer",
  "volunteer",
];

const DEMO_CHART_DATA = [
  { track: "Agentic", count: 14 },
  { track: "Cyber", count: 9 },
  { track: "Health", count: 11 },
  { track: "FinTech", count: 8 },
  { track: "Agri", count: 6 },
];

interface DemoPortalRow {
  id: string;
  team: string;
  stage: string;
  status: ApplicationStatus;
}

const DEMO_TABLE_ROWS: DemoPortalRow[] = [
  { id: "p1", team: "Demo Team 01", stage: "Online", status: "Registered" },
  { id: "p2", team: "Demo Team 02", stage: "Online", status: "Submitted" },
  { id: "p3", team: "Demo Team 03", stage: "Offline", status: "Shortlisted" },
  { id: "p4", team: "Demo Team 04", stage: "Offline", status: "Confirmed" },
];

const COLUMNS: DataTableColumn<DemoPortalRow>[] = [
  { key: "team", header: "Sample Record", sortable: true },
  { key: "stage", header: "Round", sortable: true },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export default function DashboardShellPreviewPage() {
  const [role, setRole] = useState<PortalRole>("participant");
  const portal = PORTAL_CONFIGS[role];

  return (
    <DashboardLayout
      role={role}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Preview" },
        { label: "Dashboard Shell" },
        { label: portal.name },
      ]}
    >
      <div className="space-y-6">
        <div className="dashboard-panel space-y-3 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-base font-semibold text-platinum-white">
                Switch Portal Theme (Isolated Phase 02 Preview)
              </h2>
              <p className="text-xs text-muted-foreground">
                Lightweight shared shell across all 5 management portals. Sample metrics & chart below are synthetic demo fixtures only.
              </p>
            </div>
            <StatusIndicator label="Demo Shell Only" tone="active" />
          </div>
          <div className="flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <Button
                key={r}
                size="sm"
                variant={role === r ? "cinematic" : "outline"}
                onClick={() => setRole(r)}
              >
                {PORTAL_CONFIGS[r].name.replace(" Dashboard", "").replace(" Portal", "")}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Sample Metric A (Demo)"
            value="12"
            sublabel="Not real registration count"
            icon={<Users className="h-4 w-4" />}
          />
          <StatCard
            label="Shell Modules"
            value={portal.navItems.length}
            sublabel={portal.codename}
            icon={<Layers className="h-4 w-4" />}
            accent={portal.accentSecondary}
          />
          <StatCard
            label="Auth / Database"
            value="Disabled"
            sublabel="Frontend only stage"
            icon={<ShieldCheck className="h-4 w-4" />}
            accent={portal.accentPrimary}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ChartContainer
            title="Synthetic Track Distribution (Demo Chart Fixture)"
            description="Verifies Recharts v3 responsiveness inside the shared portal shell."
            caption="Demo fixture only — zero live event data"
          >
            <BarChart data={DEMO_CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(244,244,245,0.08)" />
              <XAxis dataKey="track" stroke="#a5aecb" fontSize={12} />
              <YAxis stroke="#a5aecb" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0f26",
                  border: "1px solid rgba(244,244,245,0.14)",
                  borderRadius: "8px",
                  color: "#f4f4f5",
                }}
              />
              <Bar dataKey="count" fill={portal.accentPrimary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ChartContainer>

          <div className="space-y-3">
            <h3 className="font-heading text-sm font-semibold text-platinum-white">
              Responsive Table Inside Portal Shell
            </h3>
            <DataTable
              columns={COLUMNS}
              data={DEMO_TABLE_ROWS}
              pageSize={4}
              caption="Portal demo records"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
