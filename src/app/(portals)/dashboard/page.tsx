"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  Gift,
  LifeBuoy,
  Lock,
  ShieldCheck,
  Target,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { calculateProfileCompletion, deriveProgressStages } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  MetricTile,
  StagePill,
} from "@/components/participant/participant-primitives";
import { N8nLogo } from "@/components/shared/n8n-logo";
import { Button } from "@/components/ui/button";

export default function ParticipantOverviewPage() {
  const state = useParticipantStore();
  const profileCompletion = calculateProfileCompletion(state.profile);
  const stages = deriveProgressStages(state);
  const completedCount = stages.filter((s) => s.status === "Completed").length;

  type BenefitState = "Not Eligible" | "Eligible" | "Activation Pending" | "Available" | "Redeemed";
  const benefitStatus: BenefitState =
    state.shortlistState === "shortlisted" ? "Activation Pending" : "Not Eligible";
  const benefitStatesList: BenefitState[] = [
    "Not Eligible",
    "Eligible",
    "Activation Pending",
    "Available",
    "Redeemed",
  ];

  const firstName = state.profile.fullName.split(" ")[0] || "Participant";
  const roleLabel = state.team ? (state.team.isLeader ? "Team Leader" : "Team Member") : "No Team";

  const nextAction =
    profileCompletion < 80
      ? { label: "Complete your profile", href: "/dashboard/profile", cta: "Complete Profile" }
      : !state.team
        ? { label: "Create or join a team", href: "/dashboard/team", cta: "Manage Team" }
        : state.registration.status === "Draft"
          ? { label: "Submit team registration", href: "/dashboard/registration", cta: "Review Registration" }
          : !state.selectedMissionId
            ? { label: "Select a problem statement", href: "/dashboard/missions", cta: "Explore Problems" }
            : state.ideaSubmission.status === "Draft"
              ? { label: "Submit Round 1 idea proposal", href: "/dashboard/submissions", cta: "Submit Idea" }
              : state.shortlistState === "shortlisted" && state.payment.state !== "successful"
                ? { label: "Complete simulated Round 2 fee confirmation", href: "/dashboard/payment", cta: "Open Payment" }
                : state.payment.state === "successful" && !state.finale.confirmed
                  ? { label: "Confirm Grand Finale attendance", href: "/dashboard/finale", cta: "Confirm Finale" }
                  : !state.finalSubmission.submittedAt && state.finale.confirmed
                    ? { label: "Prepare final Round 2 build submission", href: "/dashboard/final-submission", cta: "Final Submission" }
                    : { label: "Review schedule & entry pass", href: "/dashboard/id-card", cta: "View Digital Pass" };

  // Dynamic quick actions relevant to participant's current state
  const quickActions = [
    profileCompletion < 100 && {
      label: "Complete Profile",
      href: "/dashboard/profile",
      icon: UserCheck,
    },
    { label: "Manage Team", href: "/dashboard/team", icon: Users },
    state.team && { label: "Explore Problems", href: "/dashboard/missions", icon: Target },
    state.selectedMissionId &&
      state.ideaSubmission.status === "Draft" && {
        label: "Submit Idea",
        href: "/dashboard/submissions",
        icon: Upload,
      },
    { label: "View Schedule", href: "/dashboard/schedule", icon: CalendarClock },
    { label: "Contact Support", href: "/dashboard/support", icon: LifeBuoy },
  ].filter(Boolean) as Array<{ label: string; href: string; icon: typeof Users }>;

  return (
    <ParticipantShell
      pageTitle="Command Centre"
      breadcrumbs={[{ label: "Participant Dashboard" }, { label: "Overview" }]}
    >
      <DemoNoticeBanner compact />

      {/* Welcome Hero */}
      <CmdCard
        accent="cyan"
        className="relative overflow-hidden bg-gradient-to-br from-[#10152B] via-[#0B1026] to-[#080A20] p-6 sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#00D4FF]/12 blur-3xl"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#00D4FF] uppercase">
                Hack With DYPTC 2027 · Avengers Edition
              </span>
              <StagePill status={state.eventState} />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Welcome back, <span className="text-[#FFC96C]">{firstName}</span>
            </h2>
            <p className="max-w-xl text-sm text-[#A5AECB] sm:text-base">
              Your mission starts here. Track team readiness, challenge selection, submissions, and Grand Finale logistics from one unified workspace.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-xs text-[#D8DCE8]">
              <span>
                Team: <strong className="text-[#F4F4F5]">{state.team?.name ?? "Not assigned"}</strong>
              </span>
              <span className="text-white/25">|</span>
              <span>
                ID: <strong className="text-[#FFC96C]">{state.team?.id ?? "Pending"}</strong>
              </span>
              <span className="text-white/25">|</span>
              <span>
                Role: <strong className="text-[#00D4FF]">{roleLabel}</strong>
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 rounded-xl border border-[#00D4FF]/25 bg-[#080A20]/90 p-4 sm:min-w-[260px]">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#FFC96C] uppercase">
              Next Required Action
            </p>
            <p className="font-heading text-sm font-semibold text-[#F4F4F5]">
              {nextAction.label}
            </p>
            <Button
              asChild
              size="sm"
              className="mt-1 bg-[#2563EB] text-[#F4F4F5] hover:bg-[#1D4ED8]"
            >
              <Link href={nextAction.href}>
                {nextAction.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </CmdCard>

      {/* Core Metric Tiles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Registration Status"
          value={state.registration.status}
          sublabel={`ID: ${state.registration.registrationId}`}
          icon={<ClipboardList className="h-4 w-4" />}
          accent="#00D4FF"
        />
        <MetricTile
          label="Current Round"
          value={state.shortlistState === "shortlisted" ? "Round 2" : "Round 1"}
          sublabel={
            state.shortlistState === "shortlisted"
              ? `${EVENT_CONFIG.formats.round2} · 19–20 Feb 2027`
              : `${EVENT_CONFIG.formats.round1}`
          }
          icon={<ShieldCheck className="h-4 w-4" />}
          accent="#FFC96C"
        />
        <MetricTile
          label="Profile Completion"
          value={`${profileCompletion}%`}
          sublabel={profileCompletion >= 80 ? "Ready for submissions" : "Add missing fields"}
          icon={<UserCheck className="h-4 w-4" />}
          accent="#2563EB"
        />
        <MetricTile
          label="Upcoming Deadline"
          value={EVENT_CONFIG.dates.round1SubmissionDeadline}
          sublabel={`Grand Finale: ${EVENT_CONFIG.grandFinaleDateLabel}`}
          icon={<CalendarClock className="h-4 w-4" />}
          accent="#FF8C32"
        />
      </div>

      {/* 9-Stage Mission Progress Tracker */}
      <CmdCard accent="cyan" className="p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#00D4FF] uppercase">
              Mission Telemetry
            </p>
            <h3 className="mt-0.5 font-heading text-lg font-semibold text-[#F4F4F5]">
              9-Stage Hackathon Progress ({completedCount} / 9 Completed)
            </h3>
          </div>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-[#080A20]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#00D4FF] to-[#FFC96C] transition-all duration-500"
              style={{ width: `${Math.round((completedCount / 9) * 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {stages.map((stage) => {
            const Icon =
              stage.status === "Completed"
                ? CheckCircle2
                : stage.status === "Locked"
                  ? Lock
                  : ShieldCheck;
            return (
              <Link
                key={stage.number}
                href={stage.href}
                className="group flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#080A20]/80 p-4 transition-colors hover:border-[#00D4FF]/45 hover:bg-[#0D1330]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#FFC96C]">
                      {stage.number}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        stage.status === "Completed"
                          ? "text-[#00D4FF]"
                          : stage.status === "Locked"
                            ? "text-[#64748B]"
                            : "text-[#FFC96C]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <StagePill status={stage.status} />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#F4F4F5] group-hover:text-[#00D4FF]">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A5AECB]">{stage.detail}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </CmdCard>

      {/* Rewards & Benefits — n8n Cloud Pro (No private links exposed) */}
      <CmdCard
        accent="neutral"
        className="relative overflow-hidden border-[#FF6D5A]/40 bg-gradient-to-br from-[#131229] via-[#0E1228] to-[#080A20] p-5 sm:p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-[#FF6D5A]/15 blur-3xl"
        />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <N8nLogo size="sm" />
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#FF8C7A] uppercase">
                  <Gift className="h-3 w-3" aria-hidden="true" />
                  Rewards &amp; Benefits
                </p>
                <h3 className="font-heading text-base font-semibold text-[#F4F4F5] sm:text-lg">
                  n8n Cloud Pro — Complimentary 1-Month Subscription
                </h3>
              </div>
            </div>
            <span
              data-testid="n8n-benefit-status"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                benefitStatus === "Not Eligible"
                  ? "border-white/15 bg-white/5 text-[#94A3B8]"
                  : "border-[#FF6D5A]/50 bg-[#FF6D5A]/15 text-[#FF9D8D]"
              }`}
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              {benefitStatus}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-[#080A20]/80 p-3.5 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AECB]">
                Eligibility Status
              </p>
              <p className="mt-1 font-semibold text-[#F4F4F5]">
                {state.shortlistState === "shortlisted"
                  ? "Eligible (Shortlisted Finalist)"
                  : "Not Eligible (Requires Shortlisting)"}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#080A20]/80 p-3.5 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AECB]">
                Activation Availability
              </p>
              <p className="mt-1 font-semibold text-[#FFC96C]">
                {state.shortlistState === "shortlisted"
                  ? "Pending Secure Backend Release"
                  : "Locked Until Shortlisted"}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#080A20]/80 p-3.5 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AECB]">
                Redemption Instructions
              </p>
              <p className="mt-1 text-[#D8DCE8]">
                Activation details will be shared with eligible finalists.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {benefitStatesList.map((st) => (
              <span
                key={st}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                  st === benefitStatus
                    ? "border-[#FF6D5A]/60 bg-[#FF6D5A]/20 text-[#FFD0C7]"
                    : "border-white/10 bg-white/[0.02] text-[#64748B]"
                }`}
              >
                {st}
              </span>
            ))}
          </div>
        </div>
      </CmdCard>

      {/* Bottom Row: Quick Actions + Latest Announcements */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <CmdCard accent="neutral" className="space-y-4 p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#FFC96C] uppercase">
              Quick Actions
            </p>
            <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
              Relevant Shortcuts
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.href}
                  href={act.href}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#080A20] px-3.5 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF]"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-[#00D4FF]" aria-hidden="true" />
                    {act.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#A5AECB]" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </CmdCard>

        <CmdCard accent="neutral" className="space-y-4 p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#00D4FF] uppercase">
                Command Feed
              </p>
              <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
                Latest Announcements
              </h3>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard/announcements">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                View All
              </Link>
            </Button>
          </div>
          <div className="space-y-2.5">
            {state.announcements.slice(0, 3).map((ann) => (
              <Link
                key={ann.id}
                href="/dashboard/announcements"
                className="block rounded-lg border border-white/10 bg-[#080A20]/80 p-3.5 transition-colors hover:border-[#00D4FF]/35"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-sm font-semibold text-[#F4F4F5]">
                    {ann.title}
                  </p>
                  <StagePill status={ann.category} />
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#A5AECB]">{ann.body}</p>
                <p className="mt-1.5 font-mono text-[10px] text-[#64748B]">
                  {ann.createdAt}
                </p>
              </Link>
            ))}
          </div>
        </CmdCard>
      </div>
    </ParticipantShell>
  );
}
