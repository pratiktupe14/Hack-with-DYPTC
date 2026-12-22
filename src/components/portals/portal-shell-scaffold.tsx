"use client";

import Link from "next/link";
import type { PortalRole } from "@/types/event";
import { PORTAL_CONFIGS } from "@/config/portals";
import { DashboardLayout } from "./dashboard-layout";
import { StatCard } from "./stat-card";
import { StatusIndicator } from "./status-indicator";
import { EmptyState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers, ShieldAlert } from "lucide-react";

export function PortalShellScaffold({
  role,
  plannedPhase,
}: {
  role: PortalRole;
  plannedPhase: string;
}) {
  const portal = PORTAL_CONFIGS[role];

  return (
    <DashboardLayout
      role={role}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Portals (Demo)" },
        { label: portal.name },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-1/80 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-xl font-bold text-platinum-white sm:text-2xl">
                {portal.name} Shell
              </h2>
              <StatusIndicator label={plannedPhase} tone="pending" />
            </div>
            <p className="text-sm text-muted-foreground">
              Phase 02 reusable shell scaffold for <span className="text-platinum-white">{portal.codename}</span>. Full portal modules will be built in {plannedPhase}.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/preview/dashboard-shell">
              Interactive Shell Preview
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Planned Sidebar Modules"
            value={portal.navItems.length}
            sublabel="Shell links wired for layout preview"
            icon={<Layers className="h-4 w-4" />}
          />
          <StatCard
            label="Backend Integration"
            value="Off"
            sublabel="Frontend only — no live auth or database"
            icon={<ShieldAlert className="h-4 w-4" />}
            accent={portal.accentSecondary}
          />
          <StatCard
            label="Accent Theme"
            value={portal.accentPrimary}
            sublabel={`Secondary: ${portal.accentSecondary}`}
            accent={portal.accentPrimary}
          />
        </div>

        <EmptyState
          title={`${portal.name} modules arrive in ${plannedPhase}`}
          description="This Phase 02 route verifies responsive sidebar navigation, mobile drawer behavior, breadcrumbs, header controls, and portal theme isolation."
        />
      </div>
    </DashboardLayout>
  );
}
