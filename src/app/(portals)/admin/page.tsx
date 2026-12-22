"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  Award,
  ClipboardList,
  CreditCard,
  Gavel,
  IndianRupee,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { deriveAdminAnalytics } from "@/lib/admin-utils";
import { formatINR } from "@/lib/utils";
import { useCommandStore } from "@/stores/command-store";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  ManagementCard,
  ManagementChart,
  ManagementMetricCard,
  ManagementStatusBadge,
  MGMT_CHART_COLORS,
  MGMT_TOOLTIP_STYLE,
} from "@/components/management/management-primitives";

export default function AdminOverviewPage() {
  const store = useCommandStore();
  const [dateFilter, setDateFilter] = useState("all");
  const [roundFilter, setRoundFilter] = useState("all");

  const analytics = useMemo(() => deriveAdminAnalytics(store), [store]);
  const { kpis, charts } = analytics;

  const filteredTrends = useMemo(() => {
    if (dateFilter === "today") return charts.registrationTrends.slice(-1);
    if (dateFilter === "7d") return charts.registrationTrends.slice(-7);
    if (dateFilter === "30d") return charts.registrationTrends.slice(-30);
    return charts.registrationTrends;
  }, [charts.registrationTrends, dateFilter]);

  const pendingExpenses = store.expenseRequests.filter(
    (e) => e.status === "Submitted" || e.status === "Under Review"
  );
  const pendingRegs = store.registrations.filter(
    (r) => r.status === "Under Review" || r.status === "Draft"
  );

  return (
    <AdminShell
      pageTitle="Admin Dashboard"
      breadcrumbs={[{ label: "Admin" }, { label: "Dashboard" }]}
    >
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] p-6 text-white shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-1/3 opacity-25"
          style={{
            background: "linear-gradient(120deg, transparent 15%, #F97316 100%)",
          }}
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-[#FED7AA]">
              Hack With DYPTC 2027 · Event Management Overview
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {store.adminProfile.fullName.replace(" (Demo)", "")}
            </h2>
            <p className="max-w-2xl text-xs text-blue-100 sm:text-sm">
              Monitor live demo registrations, revenue, evaluations, organizer tasks, and
              expense approvals from one unified Royal Blue command centre. Planning targets
              ({EVENT_CONFIG.expectedMetrics.onlineTeams} teams) remain distinct from actual demo rows.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <select
              aria-label="Filter dashboard date range"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="h-9 rounded-[10px] border border-white/25 bg-white/15 px-3 text-xs font-medium text-white backdrop-blur-sm focus:outline-none"
            >
              <option value="today" className="text-[#0F172A]">Today</option>
              <option value="7d" className="text-[#0F172A]">Last 7 days</option>
              <option value="30d" className="text-[#0F172A]">Last 30 days</option>
              <option value="all" className="text-[#0F172A]">All time</option>
            </select>
            <select
              aria-label="Filter competition round"
              value={roundFilter}
              onChange={(e) => setRoundFilter(e.target.value)}
              className="h-9 rounded-[10px] border border-white/25 bg-white/15 px-3 text-xs font-medium text-white backdrop-blur-sm focus:outline-none"
            >
              <option value="all" className="text-[#0F172A]">All Rounds</option>
              <option value="round1" className="text-[#0F172A]">Round 1 (Online)</option>
              <option value="round2" className="text-[#0F172A]">Round 2 (Offline)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Core 8 Executive KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ManagementMetricCard
          label="Total Registrations"
          value={kpis.totalRegistrations}
          hint={`Expected target: ${EVENT_CONFIG.expectedMetrics.onlineTeams} teams`}
          icon={<ClipboardList className="h-4.5 w-4.5" />}
          tone="blue"
        />
        <ManagementMetricCard
          label="Total Participants"
          value={kpis.individualParticipants}
          hint={`${kpis.offlineAttendance} checked in (demo)`}
          icon={<UserCheck className="h-4.5 w-4.5" />}
          tone="blue"
        />
        <ManagementMetricCard
          label="Total Teams"
          value={kpis.totalTeams}
          hint={`${kpis.confirmedFinalists} confirmed finalists`}
          icon={<Users className="h-4.5 w-4.5" />}
          tone="orange"
        />
        <ManagementMetricCard
          label="Shortlisted Teams"
          value={kpis.shortlistedTeams}
          hint={`${kpis.evaluatedSubmissions} submissions evaluated`}
          icon={<Award className="h-4.5 w-4.5" />}
          tone="orange"
        />
        <ManagementMetricCard
          label="Total Revenue"
          value={formatINR(kpis.totalCashRevenue)}
          hint={`Reg fees: ${formatINR(kpis.registrationRevenue)}`}
          icon={<IndianRupee className="h-4.5 w-4.5" />}
          tone="green"
        />
        <ManagementMetricCard
          label="Pending Payments"
          value={store.payments.filter((p) => p.status === "pending").length}
          hint={`${kpis.paidTeams} teams paid (demo)`}
          icon={<CreditCard className="h-4.5 w-4.5" />}
          tone="amber"
        />
        <ManagementMetricCard
          label="Active Judges"
          value={`${kpis.assignedJudges} / ${EVENT_CONFIG.expectedMetrics.plannedJudges}`}
          hint="Active slots / Planned target"
          icon={<Gavel className="h-4.5 w-4.5" />}
          tone="blue"
        />
        <ManagementMetricCard
          label="Active Volunteers"
          value={kpis.activeVolunteers}
          hint={`${kpis.openTickets} open support ticket(s)`}
          icon={<ShieldCheck className="h-4.5 w-4.5" />}
          tone="orange"
        />
      </div>

      {/* Primary Royal Blue & Royal Orange Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        <ManagementChart title="Registration Growth" subtitle="Cumulative & daily demo signups">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={filteredTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} allowDecimals={false} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="cumulative" stroke="#1D4ED8" fill="#1D4ED8" fillOpacity={0.14} />
            </AreaChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Daily Registrations" subtitle="Signup pace by date">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={filteredTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="date" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} allowDecimals={false} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="daily" stroke="#F97316" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Revenue Overview (₹)" subtitle="Registration fees & payments">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={charts.paymentSummary}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="amount" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Domain Participation" subtitle="Teams across challenge tracks">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={charts.domainDistribution} dataKey="value" nameKey="name" outerRadius={72} label>
                {charts.domainDistribution.map((_, i) => (
                  <Cell key={i} fill={MGMT_CHART_COLORS[i % MGMT_CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Submission Progress" subtitle="Round 1 pipeline status">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={charts.submissionBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={9} />
              <YAxis stroke="#64748B" fontSize={10} allowDecimals={false} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="count" fill="#F97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Evaluation Progress" subtitle="Scored vs pending submissions">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={charts.evaluationProgress} dataKey="value" nameKey="name" innerRadius={46} outerRadius={72}>
                <Cell fill="#1D4ED8" />
                <Cell fill="#E2E8F0" />
              </Pie>
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Attendance Tracking" subtitle="Demo check-in ratio">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={charts.attendanceChart} dataKey="value" nameKey="name" innerRadius={46} outerRadius={72}>
                <Cell fill="#F97316" />
                <Cell fill="#E2E8F0" />
              </Pie>
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Shortlisting Funnel" subtitle="End-to-end team progression">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={charts.funnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis type="number" stroke="#64748B" fontSize={10} allowDecimals={false} />
              <YAxis type="category" dataKey="stage" stroke="#475569" fontSize={10} width={72} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Bar dataKey="count" fill="#1D4ED8" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>

        <ManagementChart title="Revenue vs Expenses (₹)" subtitle={`Remaining budget: ${formatINR(kpis.remainingBudget)}`}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={charts.financeCompare}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={9} />
              <YAxis stroke="#64748B" fontSize={10} />
              <Tooltip contentStyle={MGMT_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="revenue" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#F97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ManagementChart>
      </div>

      {/* Pending Approvals + Recent Activity + Quick Actions */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <ManagementCard className="space-y-4 p-5 xl:col-span-4">
          <div className="flex items-center justify-between">
            <h3 className="mgmt-heading text-sm">Pending Approvals</h3>
            <ManagementStatusBadge label={`${pendingRegs.length + pendingExpenses.length} Open`} />
          </div>
          <div className="space-y-2.5 text-xs">
            {pendingExpenses.map((e) => (
              <Link
                key={e.id}
                href="/admin/finance"
                className="flex items-center justify-between rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-3 hover:border-[#F97316]"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#0F172A]">{e.description}</p>
                  <p className="text-[11px] text-[#C2410C]">
                    Expense · {formatINR(e.requestedAmountINR)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#F97316]" />
              </Link>
            ))}
            {pendingRegs.slice(0, 3).map((r) => (
              <Link
                key={r.id}
                href="/admin/registrations"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 hover:border-[#1D4ED8]/40"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#0F172A]">{r.teamName}</p>
                  <p className="text-[11px] text-[#64748B]">Registration · {r.status}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
              </Link>
            ))}
          </div>
        </ManagementCard>

        <ManagementCard className="space-y-3 p-5 xl:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="mgmt-heading text-sm">Recent Activity</h3>
            <Link href="/admin/activity-logs" className="text-xs font-semibold text-[#1D4ED8] hover:underline">
              View All →
            </Link>
          </div>
          <div className="divide-y divide-[#F1F5F9]">
            {store.activityLogs.slice(0, 5).map((l) => (
              <div key={l.id} className="flex flex-col gap-0.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-semibold text-[#1D4ED8]">{l.module}</span>
                  <span className="mx-1.5 text-[#CBD5E1]">·</span>
                  <span className="text-[#0F172A]">{l.action}</span>
                </div>
                <span className="font-mono text-[10px] text-[#64748B]">{l.timestamp}</span>
              </div>
            ))}
          </div>
        </ManagementCard>

        <ManagementCard className="space-y-3 p-5 xl:col-span-3">
          <h3 className="mgmt-heading text-sm">Quick Actions</h3>
          <div className="space-y-2">
            {[
              { label: "Registrations", href: "/admin/registrations", icon: ClipboardList },
              { label: "Finance & Expenses", href: "/admin/finance", icon: Wallet },
              { label: "Evaluation Sync", href: "/admin/evaluation", icon: Gavel },
              { label: "Reports & Exports", href: "/admin/reports", icon: Award },
              { label: "Admin Profile", href: "/admin/profile", icon: UserCheck },
            ].map((q) => {
              const Icon = q.icon;
              return (
                <Link
                  key={q.href}
                  href={q.href}
                  className="flex items-center justify-between rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    {q.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
                </Link>
              );
            })}
          </div>
        </ManagementCard>
      </div>
    </AdminShell>
  );
}
