"use client";

import { useState } from "react";
import Link from "next/link";
import { Printer, Send, Save } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PROPOSED_DOMAINS } from "@/data/missions";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  LockedModuleCard,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ParticipantRegistrationPage() {
  const { team, profile, registration, updateRegistration, submitRegistration } =
    useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [track, setTrack] = useState(registration.selectedTrack);
  const [notes, setNotes] = useState(registration.notes);

  const canEdit =
    team?.isLeader &&
    (registration.status === "Draft" || registration.status === "Changes Requested");

  return (
    <ParticipantShell
      pageTitle="Registration Details"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Registration" },
      ]}
    >
      <PageIntro
        eyebrow="Round 1 Filing"
        title="Registration Details"
        description={`Online registration fee: ${EVENT_CONFIG.fees.onlineLabel}. Offline finale fee (shortlisted only): ${EVENT_CONFIG.fees.offlineLabel}.`}
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="print:hidden"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print Demo Summary
          </Button>
        }
      />

      <DemoNoticeBanner compact />

      {!team ? (
        <LockedModuleCard
          title="No Team Registered Yet"
          description="Create or join a demo team before reviewing or submitting your registration details."
          ctaLabel="Go to Team Management"
          ctaHref="/dashboard/team"
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CmdCard accent="cyan" className="space-y-5 p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A5AECB] uppercase">
                  Registration ID (Demo)
                </p>
                <p className="font-mono text-lg font-bold text-[#FFC96C]">
                  {registration.registrationId}
                </p>
              </div>
              <StagePill status={registration.status} />
            </div>

            <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <InfoRow label="Team Name" value={team.name} />
              <InfoRow label="Team ID" value={team.id} mono />
              <InfoRow label="Institution" value={profile.college || "TBA"} />
              <InfoRow
                label="Submitted Date"
                value={registration.submittedAt ?? "Not submitted yet"}
              />
              <InfoRow label="Selected Track" value={registration.selectedTrack} />
              <InfoRow label="Team Size Policy" value={EVENT_CONFIG.fees.teamSizeLabel} />
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#00D4FF] uppercase">
                Registered Roster ({team.members.length})
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-xs">
                  <thead className="border-b border-white/10 font-mono text-[10px] text-[#A5AECB] uppercase">
                    <tr>
                      <th className="py-2">Name</th>
                      <th className="py-2">Role</th>
                      <th className="py-2">Email</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {team.members.map((m) => (
                      <tr key={m.id}>
                        <td className="py-2.5 font-medium text-[#F4F4F5]">{m.name}</td>
                        <td className="py-2.5 text-[#FFC96C]">{m.role}</td>
                        <td className="py-2.5 font-mono text-[#A5AECB]">{m.email}</td>
                        <td className="py-2.5">
                          <StagePill status={m.invitationStatus} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {registration.reviewFeedback ? (
              <div className="rounded-lg border border-[#FFC96C]/35 bg-[#FFC96C]/10 p-3 text-xs text-[#F4F4F5]">
                <strong className="text-[#FFC96C]">Reviewer Note:</strong> {registration.reviewFeedback}
              </div>
            ) : null}
          </CmdCard>

          <CmdCard accent="neutral" className="space-y-4 p-6 lg:col-span-4 print:hidden">
            <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
              {canEdit ? "Edit Draft Registration" : "Registration Locked"}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Selected Track</label>
                <select
                  disabled={!canEdit}
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5] disabled:opacity-50"
                >
                  {PROPOSED_DOMAINS.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Application Notes</label>
                <Textarea
                  disabled={!canEdit}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                />
              </div>

              {canEdit ? (
                <div className="flex flex-col gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      updateRegistration({ selectedTrack: track, notes });
                      showToast({ title: "Registration draft saved locally" });
                    }}
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Save Draft Changes
                  </Button>
                  <Button
                    type="button"
                    className="bg-[#2563EB] hover:bg-[#1D4ED8]"
                    onClick={() => {
                      updateRegistration({ selectedTrack: track, notes });
                      submitRegistration();
                      showToast({
                        title: "Demo Registration Submitted",
                        description: "No official registration was transmitted.",
                      });
                    }}
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Submit Demo Registration
                  </Button>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-[#A5AECB]">
                  {team.isLeader
                    ? `Current status is ${registration.status}. Edits are permitted only in Draft or Changes Requested states.`
                    : "Only the team leader can submit or modify registration details."}
                </p>
              )}

              <Button asChild variant="outline" size="sm" className="w-full">
                <Link href="/dashboard/missions">Next: Problem Statements →</Link>
              </Button>
            </div>
          </CmdCard>
        </div>
      )}
    </ParticipantShell>
  );
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-lg border border-white/10 bg-[#080A20] p-3">
      <p className="font-mono text-[10px] tracking-[0.14em] text-[#A5AECB] uppercase">{label}</p>
      <p className={`mt-1 text-sm font-medium text-[#F4F4F5] ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}
