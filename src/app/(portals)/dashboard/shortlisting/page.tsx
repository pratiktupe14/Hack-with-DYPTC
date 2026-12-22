"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin, ShieldAlert, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { useParticipantStore } from "@/stores/participant-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";

export default function ParticipantShortlistingPage() {
  const { shortlistState, shortlistNote, payment, finale } = useParticipantStore();

  return (
    <ParticipantShell
      pageTitle="Shortlisting Result"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Shortlisting" },
      ]}
    >
      <PageIntro
        eyebrow="Round 1 Evaluation"
        title="Shortlisting Result"
        description="Track your team's selection status for the 28-hour offline Grand Finale. Official evaluation scores are never fabricated."
      />

      <DemoNoticeBanner compact message="Shortlisting states shown here reflect local demo scenarios only." />

      {shortlistState === "shortlisted" ? (
        <div className="space-y-6">
          <CmdCard accent="gold" className="relative overflow-hidden bg-gradient-to-br from-[#10152B] via-[#131836] to-[#080A20] p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[#FFC96C]" aria-hidden="true" />
                <StagePill status="Shortlisted (Demo)" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F4F4F5] sm:text-3xl">
                Congratulations — Invited to the Grand Finale
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-[#D8DCE8]">
                In this simulated scenario, your team has qualified for Round 2 ({EVENT_CONFIG.grandFinaleDateLabel}, {EVENT_CONFIG.durationHours} Hours) at {EVENT_CONFIG.institution}, {EVENT_CONFIG.venue}.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild className="bg-[#2563EB] hover:bg-[#1D4ED8]">
                  <Link href="/dashboard/payment">
                    {payment.state === "successful" ? "View Demo Receipt" : `Proceed to Fee (${EVENT_CONFIG.fees.offlineLabel})`}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard/finale">Open Grand Finale Brief</Link>
                </Button>
              </div>
            </div>
          </CmdCard>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <CmdCard accent="cyan" className="space-y-3 p-5">
              <h4 className="font-heading text-base font-semibold text-[#F4F4F5]">
                Venue & Confirmation Info
              </h4>
              <p className="flex items-start gap-2 text-sm text-[#A5AECB]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                {EVENT_CONFIG.contact.campusAddress}
              </p>
              <p className="font-mono text-xs text-[#FFC96C]">
                Confirmation Deadline: TBA
              </p>
            </CmdCard>

            <CmdCard accent="neutral" className="space-y-3 p-5">
              <h4 className="font-heading text-base font-semibold text-[#F4F4F5]">
                Next-Step Checklist
              </h4>
              <ul className="space-y-2 text-xs text-[#D8DCE8]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`h-4 w-4 ${payment.state === "successful" ? "text-[#00D4FF]" : "text-[#64748B]"}`} />
                  Simulated offline fee confirmation ({EVENT_CONFIG.fees.offlineLabel})
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`h-4 w-4 ${finale.confirmed ? "text-[#00D4FF]" : "text-[#64748B]"}`} />
                  Confirm Grand Finale attendance
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#64748B]" />
                  Download digital entry pass & review travel logistics
                </li>
              </ul>
            </CmdCard>
          </div>
        </div>
      ) : shortlistState === "waitlisted" ? (
        <CmdCard accent="gold" className="space-y-4 p-8 text-center">
          <Clock className="mx-auto h-10 w-10 text-[#FFC96C]" />
          <h3 className="font-display text-2xl font-bold text-[#F4F4F5]">Placed on Waitlist (Demo)</h3>
          <p className="mx-auto max-w-lg text-sm text-[#A5AECB]">
            {shortlistNote ?? "Your team is currently waitlisted. Seats open automatically if confirmed finalists withdraw."}
          </p>
          <p className="font-mono text-xs text-[#FFC96C]">Payment remains locked until upgraded to Shortlisted.</p>
        </CmdCard>
      ) : shortlistState === "not_shortlisted" ? (
        <CmdCard accent="red" className="space-y-4 p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-400" />
          <h3 className="font-display text-2xl font-bold text-[#F4F4F5]">Not Shortlisted (Demo)</h3>
          <p className="mx-auto max-w-lg text-sm text-[#A5AECB]">
            Thank you for submitting your Round 1 proposal. No payment is required for teams not advancing to Round 2.
          </p>
        </CmdCard>
      ) : (
        <CmdCard accent="cyan" className="space-y-4 p-8 text-center">
          <Clock className="mx-auto h-10 w-10 text-[#00D4FF]" />
          <h3 className="font-display text-2xl font-bold text-[#F4F4F5]">Evaluation Pending</h3>
          <p className="mx-auto max-w-lg text-sm text-[#A5AECB]">
            Round 1 evaluation results have not been announced yet. Shortlist announcement date: TBA.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/submissions">Review Idea Submission</Link>
          </Button>
        </CmdCard>
      )}
    </ParticipantShell>
  );
}
