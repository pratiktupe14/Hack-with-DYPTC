"use client";

import { useEffect, useState } from "react";
import { Eye, History, Lock, Plus, Save, Send, X } from "lucide-react";
import { DEMO_DASHBOARD_MISSIONS } from "@/data/participant-scenarios";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  FileUploadDropzone,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function ParticipantSubmissionsPage() {
  const {
    team,
    selectedMissionId,
    ideaSubmission,
    saveIdeaDraft,
    submitIdeaProposal,
  } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState({
    title: ideaSubmission.title,
    problemId: ideaSubmission.problemId ?? selectedMissionId ?? "",
    problemUnderstanding: ideaSubmission.problemUnderstanding,
    proposedSolution: ideaSubmission.proposedSolution,
    innovation: ideaSubmission.innovation,
    agenticArchitecture: ideaSubmission.agenticArchitecture,
    feasibility: ideaSubmission.feasibility,
    expectedImpact: ideaSubmission.expectedImpact,
    githubUrl: ideaSubmission.githubUrl,
    demoVideoUrl: ideaSubmission.demoVideoUrl,
  });
  const [techStack, setTechStack] = useState<string[]>(ideaSubmission.techStack);
  const [techInput, setTechInput] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const locked = ideaSubmission.deadlineLocked || !team?.isLeader;

  // Lightweight local autosave when user edits fields
  useEffect(() => {
    if (locked) return;
    const t = window.setTimeout(() => {
      saveIdeaDraft({ ...form, techStack });
    }, 900);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, techStack]);

  const setField = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setValidationError(null);
  };

  const addTech = () => {
    const clean = techInput.trim();
    if (!clean || techStack.includes(clean)) return;
    setTechStack((prev) => [...prev, clean]);
    setTechInput("");
  };

  const validateAndConfirm = () => {
    if (!form.title.trim()) {
      setValidationError("Project title is required before submitting.");
      return;
    }
    if (form.problemUnderstanding.trim().length < 20 || form.proposedSolution.trim().length < 20) {
      setValidationError("Provide at least 20 characters for Problem Understanding and Proposed Solution.");
      return;
    }
    if (form.githubUrl && !/^https?:\/\//i.test(form.githubUrl)) {
      setValidationError("GitHub repository URL must start with http:// or https://.");
      return;
    }
    if (form.demoVideoUrl && !/^https?:\/\//i.test(form.demoVideoUrl)) {
      setValidationError("Demo video URL must start with http:// or https://.");
      return;
    }
    saveIdeaDraft({ ...form, techStack });
    setConfirmOpen(true);
  };

  return (
    <ParticipantShell
      pageTitle="Online Idea Submission"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Idea Submission" },
      ]}
    >
      <PageIntro
        eyebrow="Round 1 Preliminary"
        title="Online Idea Submission"
        description="Prepare your preliminary proposal, Agentic AI architecture, and presentation deck. Drafts autosave locally in your browser."
        actions={
          <div className="flex items-center gap-2">
            <StagePill status={ideaSubmission.status} />
            <Button type="button" variant="outline" size="sm" onClick={() => setPreviewOpen(true)}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </Button>
          </div>
        }
      />

      <DemoNoticeBanner
        compact
        message="Simulated uploads and submissions only. No presentation files or proposals leave your browser."
      />

      {!team?.isLeader ? (
        <div className="flex items-center gap-2 rounded-lg border border-[#FFC96C]/35 bg-[#FFC96C]/10 px-4 py-2.5 text-xs text-[#FFC96C]">
          <Lock className="h-4 w-4 shrink-0" />
          Read-only view: Only the team leader can edit or submit the Round 1 proposal.
        </div>
      ) : null}

      {validationError ? (
        <div className="rounded-lg border border-[#B91C1C]/50 bg-[#B91C1C]/15 px-4 py-2.5 text-xs text-red-200">
          {validationError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <CmdCard accent="cyan" className="space-y-5 p-6 lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 sm:col-span-2">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Project Title *</span>
              <Input
                disabled={locked}
                value={form.title}
                onChange={(e) => setField("title", e.target.value)}
                placeholder="e.g., Autonomous Incident Triage Agent"
              />
            </label>

            <label className="space-y-1.5 sm:col-span-2">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Selected Problem Statement</span>
              <select
                disabled={locked}
                value={form.problemId}
                onChange={(e) => setField("problemId", e.target.value)}
                className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5] disabled:opacity-50"
              >
                <option value="">Select a demo mission…</option>
                {DEMO_DASHBOARD_MISSIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.code} — {m.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 sm:col-span-2">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Problem Understanding *</span>
              <Textarea
                disabled={locked}
                rows={3}
                value={form.problemUnderstanding}
                onChange={(e) => setField("problemUnderstanding", e.target.value)}
                placeholder="Explain the core pain point and operational stakes."
              />
            </label>

            <label className="space-y-1.5 sm:col-span-2">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Proposed Solution *</span>
              <Textarea
                disabled={locked}
                rows={3}
                value={form.proposedSolution}
                onChange={(e) => setField("proposedSolution", e.target.value)}
                placeholder="Describe what your autonomous system accomplishes."
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Innovation</span>
              <Textarea
                disabled={locked}
                rows={3}
                value={form.innovation}
                onChange={(e) => setField("innovation", e.target.value)}
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Agentic AI Architecture</span>
              <Textarea
                disabled={locked}
                rows={3}
                value={form.agenticArchitecture}
                onChange={(e) => setField("agenticArchitecture", e.target.value)}
                placeholder="Planner -> Tool Caller -> Verifier -> Human Gate"
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Feasibility</span>
              <Textarea
                disabled={locked}
                rows={2}
                value={form.feasibility}
                onChange={(e) => setField("feasibility", e.target.value)}
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Expected Impact</span>
              <Textarea
                disabled={locked}
                rows={2}
                value={form.expectedImpact}
                onChange={(e) => setField("expectedImpact", e.target.value)}
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">GitHub Repository URL</span>
              <Input
                disabled={locked}
                value={form.githubUrl}
                onChange={(e) => setField("githubUrl", e.target.value)}
                placeholder="https://github.com/..."
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Demo Video URL</span>
              <Input
                disabled={locked}
                value={form.demoVideoUrl}
                onChange={(e) => setField("demoVideoUrl", e.target.value)}
                placeholder="https://..."
              />
            </label>
          </div>

          {/* Tech stack */}
          <div className="space-y-2">
            <span className="font-heading text-xs font-medium text-[#D8DCE8]">Technology Stack</span>
            <div className="flex gap-2">
              <Input
                disabled={locked}
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTech();
                  }
                }}
                placeholder="Add framework / model / tool"
              />
              <Button type="button" variant="outline" disabled={locked} onClick={addTech} aria-label="Add technology">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7CEBFF]">
                  {t}
                  {!locked ? (
                    <button type="button" onClick={() => setTechStack((p) => p.filter((x) => x !== t))} className="cursor-pointer">
                      <X className="h-3 w-3" />
                    </button>
                  ) : null}
                </span>
              ))}
            </div>
          </div>

          <FileUploadDropzone
            label="Presentation Upload (PPT / PPTX / PDF)"
            accept=".pdf,.ppt,.pptx"
            maxSizeMB={15}
            allowedHint="PDF, PPT, PPTX"
            value={ideaSubmission.presentationFile}
            disabled={locked}
            onSelect={(file) => saveIdeaDraft({ presentationFile: file })}
            onRemove={() => saveIdeaDraft({ presentationFile: null })}
            onError={(msg) => showToast({ title: "File validation failed", description: msg, variant: "error" })}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="font-mono text-[10px] text-[#A5AECB]">
              {ideaSubmission.lastSavedAt ? `Local draft saved: ${ideaSubmission.lastSavedAt}` : "Autosave ready"}
            </span>
            <div className="flex flex-wrap gap-2.5">
              <Button
                type="button"
                variant="outline"
                disabled={locked}
                onClick={() => {
                  saveIdeaDraft({ ...form, techStack });
                  showToast({ title: "Draft saved locally" });
                }}
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Save Draft
              </Button>
              <Button
                type="button"
                disabled={locked}
                onClick={validateAndConfirm}
                className="bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Submit Idea (Demo)
              </Button>
            </div>
          </div>
        </CmdCard>

        {/* Right: History & Deadline Status */}
        <div className="space-y-4 lg:col-span-4">
          <CmdCard accent="neutral" className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
              <Lock className="h-4 w-4 text-[#FFC96C]" />
              Submission Window
            </h3>
            <p className="text-xs text-[#A5AECB]">
              Round 1 deadline: <strong className="text-[#F4F4F5]">TBA</strong>. Deadline locking is enforced automatically once announced.
            </p>
            <StagePill status={ideaSubmission.deadlineLocked ? "Locked" : "Open (Demo)"} />
          </CmdCard>

          <CmdCard accent="neutral" className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
              <History className="h-4 w-4 text-[#00D4FF]" />
              Submission History
            </h3>
            {ideaSubmission.history.length === 0 ? (
              <p className="text-xs text-[#A5AECB]">No simulated submissions recorded yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {ideaSubmission.history.map((h) => (
                  <li key={h.version} className="rounded-lg border border-white/10 bg-[#080A20] p-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[#FFC96C]">v{h.version}</span>
                      <StagePill status={h.status} />
                    </div>
                    <p className="mt-1 font-medium text-[#F4F4F5]">{h.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#A5AECB]">{h.note} · {h.submittedAt}</p>
                  </li>
                ))}
              </ul>
            )}
          </CmdCard>
        </div>
      </div>

      <Modal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        title="Submission Preview (Demo)"
        description="Review your local Round 1 proposal before confirming submission."
      >
        <div className="space-y-3 text-xs text-[#D8DCE8]">
          <p><strong className="text-[#FFC96C]">Title:</strong> {form.title || "Untitled"}</p>
          <p><strong className="text-[#FFC96C]">Problem:</strong> {form.problemUnderstanding || "—"}</p>
          <p><strong className="text-[#FFC96C]">Solution:</strong> {form.proposedSolution || "—"}</p>
          <p><strong className="text-[#FFC96C]">Architecture:</strong> {form.agenticArchitecture || "—"}</p>
          <p><strong className="text-[#FFC96C]">Deck:</strong> {ideaSubmission.presentationFile?.name ?? "None attached"}</p>
        </div>
      </Modal>

      <ConfirmationDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Submit Demo Idea Proposal?"
        description="Simulated local submission only — no data is sent to E-Cell DYPTC servers."
        confirmLabel="Confirm Demo Submit"
        onConfirm={() => {
          const res = submitIdeaProposal();
          setConfirmOpen(false);
          showToast({
            title: res.ok ? "Simulated Submission Recorded" : "Submission Blocked",
            description: res.message,
            variant: res.ok ? "default" : "error",
          });
        }}
      />
    </ParticipantShell>
  );
}
