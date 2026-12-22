"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  Bell,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  LifeBuoy,
  QrCode,
  Receipt,
  Users,
  Utensils,
} from "lucide-react";
import { DEMO_TOTAL_TABLES } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementChart,
  ManagementMetricCard,
  ManagementNotification,
  ManagementStatusBadge,
  MGMT_TOOLTIP_STYLE,
} from "@/components/management/management-primitives";

export default function OrganizerDashboardPage() {
  const {
    organizerProfile,
    eventConfig,
    teams,
    participants,
    volunteers,
    tasks,
    buses,
    meals,
    incidents,
    tickets,
    committees,
    restAreas,
    scheduleItems,
  } = useCommandStore();

  const metrics = useMemo(() => {
    const checkedIn = participants.filter((p) => p.checkedIn).length;
    const activeVol = volunteers.filter((v) => v.present).length;
    const completedTasks = tasks.filter((t) => t.status === "Completed").length;
    const pendingTasks = tasks.filter((t) => t.status !== "Completed" && t.status !== "Cancelled").length;
    const assignedTables = teams.filter((t) => t.assignedTable && t.assignedTable !== "TBA").length;
    const totalBusSeats = buses.reduce((s, b) => s + b.capacity, 0);
    const usedBusSeats = buses.reduce(
      (s, b) =>
        s +
        b.assignedTeamIds.reduce(
          (a, tid) => a + (teams.find((t) => t.id === tid)?.memberIds.length ?? 1),
          0
        ),
      0
    );
    const mealsDistributed = meals.reduce((s, m) => s + m.redeemedCount, 0);
    const openIncidents = incidents.filter((i) => i.status !== "Resolved" && i.status !== "Closed").length;
    const openTickets = tickets.filter((t) => t.status !== "Resolved" && t.status !== "Closed").length;

    return {
      registeredTeams: teams.length,
      confirmedParticipants: participants.length,
      checkedIn,
      activeVol,
      assignedTasks: tasks.length,
      completedTasks,
      pendingTasks,
      availableTables: Math.max(0, DEMO_TOTAL_TABLES - assignedTables),
      availableSeats: Math.max(0, totalBusSeats - usedBusSeats),
      mealsDistributed,
      openIncidents,
      openTickets,
      usedBusSeats,
      totalBusSeats,
    };
  }, [teams, participants, volunteers, tasks, buses, meals, incidents, tickets]);

  const criticalIncidents = incidents.filter(
    (i) => i.priority === "Critical" && i.status !== "Resolved" && i.status !== "Closed"
  );

  const committeeWorkload = committees.slice(0, 7).map((c) => ({
    name: c.name.split(" ")[0],
    progress: c.progressPct,
  }));

  const taskChart = [
    { name: "Backlog", count: tasks.filter((t) => t.status === "Backlog").length },
    { name: "Assigned", count: tasks.filter((t) => t.status === "Assigned").length },
    { name: "In Prog", count: tasks.filter((t) => t.status === "In Progress").length },
    { name: "Blocked", count: tasks.filter((t) => t.status === "Blocked").length },
    { name: "Review", count: tasks.filter((t) => t.status === "Under Review").length },
    { name: "Done", count: tasks.filter((t) => t.status === "Completed").length },
  ];

  const attendancePie = [
    { name: "Checked In", value: metrics.checkedIn },
    { name: "Pending", value: Math.max(0, metrics.confirmedParticipants - metrics.checkedIn) },
  ];

  const volPie = [
    { name: "Present", value: metrics.activeVol },
    { name: "Off / Pending", value: Math.max(0, volunteers.length - metrics.activeVol) },
  ];

  const foodData = meals.map((m) => ({
    name: m.meal.split(" ")[0],
    redeemed: m.redeemedCount,
    remaining: Math.max(0, m.plannedCount - m.redeemedCount),
  }));

  const venueData = restAreas.map((r) => ({
    name: r.name.replace(" (Proposed)", ""),
    occupied: r.assignedCount,
    free: Math.max(0, r.mattressCapacity - r.assignedCount),
  }));

  const busData = buses.map((b) => {
    const used = b.assignedTeamIds.reduce(
      (a, tid) => a + (teams.find((t) => t.id === tid)?.memberIds.length ?? 1),
      0
    );
    return { name: b.busNumber.replace(" (Demo)", ""), used, free: Math.max(0, b.capacity - used) };
  });

  return (
    <OrganizerShell
      pageTitle="Organizer Dashboard"
      breadcrumbs={[{ label: "Organizer" }, { label: "Dashboard" }]}
    >
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] p-6 text-white shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/3 opacity-25"
          style={{ background: "linear-gradient(125deg, transparent 15%, #F97316 100%)" }}
        />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-[#FED7AA]">
              {organizerProfile.committee} · {eventConfig.lifecycleStatus}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {organizerProfile.fullName}
            </h2>
            <p className="max-w-2xl text-xs text-blue-100 sm:text-sm">
              {organizerProfile.responsibilities.slice(0, 2).join(" · ")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/organizer/attendance"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2410C]"
            >
              <QrCode className="h-3.5 w-3.5" />
              Scan QR
            </Link>
            <Link
              href="/organizer/tasks"
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              Assign Task
            </Link>
          </div>
        </div>
      </div>

      {criticalIncidents.length > 0 ? (
        <ManagementNotification
          tone="error"
          title={`Critical Operational Alert (${criticalIncidents.length})`}
          message={`${criticalIncidents[0].title} at ${criticalIncidents[0].location} — open /organizer/incidents immediately.`}
        />
      ) : null}

      {/* 12 Dynamic KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        <ManagementMetricCard label="Registered Teams" value={metrics.registeredTeams} icon={<Users className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Participants" value={metrics.confirmedParticipants} icon={<Users className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Checked In" value={metrics.checkedIn} icon={<ClipboardCheck className="h-4 w-4" />} tone="green" />
        <ManagementMetricCard label="Active Volunteers" value={metrics.activeVol} icon={<Users className="h-4 w-4" />} tone="orange" />
        <ManagementMetricCard label="Assigned Tasks" value={metrics.assignedTasks} icon={<Clock className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Completed Tasks" value={metrics.completedTasks} icon={<CheckCircle2 className="h-4 w-4" />} tone="green" />
        <ManagementMetricCard label="Pending Tasks" value={metrics.pendingTasks} icon={<Clock className="h-4 w-4" />} tone="amber" />
        <ManagementMetricCard label="Available Tables" value={metrics.availableTables} hint={`Out of ${DEMO_TOTAL_TABLES} demo slots`} icon={<Building2 className="h-4 w-4" />} tone="blue" />
        <ManagementMetricCard label="Bus Seats Free" value={metrics.availableSeats} hint={`of ${metrics.totalBusSeats}`} icon={<Bus className="h-4 w-4" />} tone="orange" />
        <ManagementMetricCard label="Meals Distributed" value={metrics.mealsDistributed} icon={<Utensils className="h-4 w-4" />} tone="orange" />
        <ManagementMetricCard label="Open Incidents" value={metrics.openIncidents} icon={<AlertTriangle className="h-4 w-4" />} tone={metrics.openIncidents > 0 ? "red" : "green"} />
        <ManagementMetricCard label="Support Tickets" value={metrics.openTickets} icon={<LifeBuoy className="h-4 w-4" />} tone="amber" />
      </div>

      {/* Quick Actions */}
      <ManagementCard className="p-5">
        <h3 className="mgmt-heading mb-3 text-sm">Quick Operations Actions</h3>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {[
            { label: "Scan QR", href: "/organizer/attendance", icon: QrCode },
            { label: "Assign Task", href: "/organizer/tasks", icon: CheckCircle2 },
            { label: "Volunteers", href: "/organizer/volunteers", icon: Users },
            { label: "Allocate Table", href: "/organizer/venue", icon: Building2 },
            { label: "Incident", href: "/organizer/incidents", icon: AlertTriangle },
            { label: "Announce", href: "/organizer/announcements", icon: Bell },
            { label: "Schedule", href: "/organizer/schedule", icon: Calendar },
            { label: "Expense", href: "/organizer/expenses", icon: Receipt },
          ].map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.label}
                href={a.href}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center text-[11px] font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
              >
                <Icon className="h-4 w-4 text-[#1D4ED8]" />
                {a.label}
              </Link>
            );
          })}
        </div>
      </ManagementCard>

      {/* 7 Interactive Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <ManagementChart title="Attendance Progress">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={attendancePie} dataKey="value" nameKey="name" innerRadius={42} outerRadius={68}>
                <Cell fill="#1D4ED8" />
                <Cell fill="#E2E8F0" />
              </Pie>
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Committee Workload (%)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={committeeWorkload}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="progress" fill="#1D4ED8" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Task Completion Pipeline">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={taskChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} allowDecimals={false} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="count" fill="#F97316" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Volunteer Availability">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={volPie} dataKey="value" nameKey="name" innerRadius={42} outerRadius={68}>
                <Cell fill="#F97316" />
                <Cell fill="#E2E8F0" />
              </Pie>
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Food Distribution">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={foodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="redeemed" fill="#1D4ED8" stackId="a" />
              <Bar dataKey="remaining" fill="#FED7AA" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Rest Zone Occupancy (Proposed)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={venueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="occupied" fill="#F97316" stackId="a" />
              <Bar dataKey="free" fill="#DBEAFE" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Transportation Utilization" className="lg:col-span-2 xl:col-span-3">
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={busData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="used" name="Assigned Seats" fill="#1D4ED8" radius={[5, 5, 0, 0]} />
              <Bar dataKey="free" name="Available Seats" fill="#F97316" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>
      </div>

      {/* Upcoming Schedule */}
      <ManagementCard className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="mgmt-heading text-sm">Upcoming Grand Finale Activities</h3>
          <Link href="/organizer/schedule" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
            Full Schedule →
          </Link>
        </div>
        <div className="divide-y divide-[#F1F5F9]">
          {scheduleItems.slice(0, 5).map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
              <div>
                <p className="font-semibold text-[#0F172A]">{s.title}</p>
                <p className="text-[11px] text-[#64748B]">{s.dayLabel} · {s.timeLabel} · {s.committee}</p>
              </div>
              <ManagementStatusBadge label={s.status} />
            </div>
          ))}
        </div>
      </ManagementCard>
    </OrganizerShell>
  );
}
