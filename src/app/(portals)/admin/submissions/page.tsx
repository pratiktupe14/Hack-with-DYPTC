"use client";

import { useState } from "react";
import { Check, Eye, Lock, Unlock } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { AdminSubmission } from "@/types/admin";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";

export default function AdminSubmissionsPage() {
  const { submissions, judges, evaluations, updateSubmission } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [viewing, setViewing] = useState<AdminSubmission | null>(null);
  const [note, setNote] = useState("");

  return (
    <AdminShell pageTitle="Online Submissions" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Submissions" }]}>
      <AdminIntro
        eyebrow="Round 1 Entries"
        title="Online Submission Management"
        description="Inspect proposals, assign evaluators, request changes, accept/reject, and lock or reopen entries. Zero fabricated file downloads."
      />
      <AdminBanner />

      <div className="space-y-4">
        {submissions.map((sub) => {
          const evalCount = evaluations.filter((e) => e.submissionId === sub.id).length;
          return (
            <AdminCard key={sub.id} accent={sub.locked ? "gold" : "default"} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#C2410C]">{sub.teamId} · {sub.id}</span>
                  <AdminBadge label={sub.status} />
                  {sub.locked ? <AdminBadge label="Locked" /> : null}
                </div>
                <h3 className="mgmt-heading text-base font-semibold text-[#0F172A]">{sub.title}</h3>
                <p className="text-xs text-[#475569]">{sub.teamName} · Mission: <span className="font-mono text-[#1D4ED8]">{sub.missionId ?? "—"}</span> · Submitted: {sub.submittedAt}</p>
                <p className="text-xs text-[#64748B]">{sub.abstract}</p>
                <p className="font-mono text-[10px] text-[#64748B]">
                  Deck: {sub.deckName ?? "None attached"} · Judges Assigned: {sub.assignedJudgeIds.length} · Evaluations Done: {evalCount}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => { setViewing(sub); setNote(sub.reviewerNote); }}><Eye className="h-3.5 w-3.5" />Review</Button>
                <Button size="sm" variant="outline" onClick={() => { updateSubmission(sub.id, { status: "Accepted" }); showToast({ title: `${sub.id} accepted` }); }}><Check className="h-3.5 w-3.5 text-[#1D4ED8]" />Accept</Button>
                <Button size="sm" variant="outline" onClick={() => updateSubmission(sub.id, { locked: !sub.locked })}>
                  {sub.locked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                  {sub.locked ? "Reopen" : "Lock"}
                </Button>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <Modal open={Boolean(viewing)} onOpenChange={(o) => !o && setViewing(null)} title={viewing?.title ?? "Submission"} description={`${viewing?.teamName ?? ""} · ${viewing?.id ?? ""}`}>
        {viewing ? (
          <div className="space-y-4 text-xs text-[#475569]">
            <p className="leading-relaxed">{viewing.abstract}</p>
            <div>
              <p className="mb-1.5 font-mono text-[10px] text-[#1D4ED8] uppercase">Assign Judges</p>
              <div className="flex flex-wrap gap-2">
                {judges.map((j) => {
                  const assigned = viewing.assignedJudgeIds.includes(j.id);
                  return (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => {
                        const next = assigned ? viewing.assignedJudgeIds.filter((x) => x !== j.id) : [...viewing.assignedJudgeIds, j.id];
                        updateSubmission(viewing.id, { assignedJudgeIds: next });
                        setViewing({ ...viewing, assignedJudgeIds: next });
                      }}
                      className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] ${
                        assigned ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]" : "border-[#E2E8F0] bg-white text-[#64748B]"
                      }`}
                    >
                      {j.id}
                    </button>
                  );
                })}
              </div>
            </div>
            <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Reviewer notes..." />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { updateSubmission(viewing.id, { status: "Accepted", reviewerNote: note }); setViewing(null); }}>Accept</Button>
              <Button size="sm" variant="outline" onClick={() => { updateSubmission(viewing.id, { status: "Changes Requested", reviewerNote: note }); setViewing(null); }}>Request Changes</Button>
              <Button size="sm" variant="outline" className="text-[#DC2626]" onClick={() => { updateSubmission(viewing.id, { status: "Rejected", reviewerNote: note }); setViewing(null); }}>Reject</Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </AdminShell>
  );
}
