"use client";

import { useCommandStore } from "@/stores/command-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementDataTable,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerTeamsPage() {
  const { teams, tracks } = useCommandStore();

  return (
    <OrganizerShell
      pageTitle="Teams Directory"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Teams" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Synced Roster
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Registered Teams ({teams.length})</h2>
      </div>

      <ManagementDataTable
        rows={teams}
        searchPlaceholder="Search team ID, name, college, or state..."
        searchFilter={(t, q) =>
          `${t.id} ${t.name} ${t.leaderName} ${t.college} ${t.state}`.toLowerCase().includes(q)
        }
        columns={[
          { key: "id", header: "Team ID", sortable: true, sortValue: (t) => t.id, render: (t) => <span className="font-mono font-semibold text-[#1D4ED8]">{t.id}</span> },
          { key: "name", header: "Team & Leader", sortable: true, sortValue: (t) => t.name, render: (t) => <div><p className="font-semibold text-[#0F172A]">{t.name}</p><p className="text-[11px] text-[#64748B]">{t.leaderName} · {t.college}</p></div> },
          { key: "track", header: "Track", render: (t) => tracks.find((x) => x.id === t.trackId)?.name ?? "—" },
          { key: "reg", header: "Registration", render: (t) => <ManagementStatusBadge label={t.registrationStatus} /> },
          { key: "short", header: "Shortlist", render: (t) => <ManagementStatusBadge label={t.shortlistStatus} /> },
          { key: "venue", header: "Room / Table", render: (t) => <span className="font-mono text-[11px] text-[#475569]">{t.assignedRoom} · {t.assignedTable}</span> },
        ]}
      />
    </OrganizerShell>
  );
}
