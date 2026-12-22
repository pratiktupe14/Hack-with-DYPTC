"use client";

import { useState } from "react";
import { History, Lock, Plus, Save, Send, X } from "lucide-react";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  FileUploadDropzone,
  LockedModuleCard,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function ParticipantFinalSubmissionPage() {
  const { team, finale, finalSubmission, saveFinalDraft, submitFinalProject } =
    useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState({
    title: finalSubmission.title,
    description: finalSubmission.description,
    githubUrl: finalSubmission.githubUrl,
    liveUrl: finalSubmission.liveUrl,
    demoVideoUrl: finalSubmission.demoVideoUrl,
    agenticImplementation: finalSubmission.agenticImplementation,
    teamContributions: finalSubmission.teamContributions,
  });
  const [techStack, setTechStack] = useState<string[]>(finalSubmission.techStack);
  const [techInput, setTechInput] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const readOnly = finalSubmission.locked || !team?.isLeader;

  const setField = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <ParticipantShell
      pageTitle="Final Project Submission"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Final Submission" },
      ]}
    >
      <PageIntro
        eyebrow="Round 2 Grand Finale"
        title="Final Project Submission"
        description="Archive your completed 28-hour prototype, live demo, architecture diagram, and team contributions. Locked read-only after final submission."
        actions={<StagePill status={finalSubmission.locked ? "Locked" : "Draft"} />}
      />

      <DemoNoticeBanner compact />

      {!finale.confirmed && !finalSubmission.locked ? (
        <LockedModuleCard
          title="Grand Finale Confirmation Required"
          description="Final project submission unlocks once your team is shortlisted, demo payment is recorded, and Grand Finale attendance is confirmed."
          ctaLabel="Open Grand Finale"
          ctaHref="/dashboard/finale"
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CmdCard accent={finalSubmission.locked ? "gold" : "cyan"} className="space-y-5 p-6 lg:col-span-8">
            {finalSubmission.locked ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#FFC96C]/40 bg-[#FFC96C]/10 px-4 py-2.5 text-xs text-[#FFC96C]">
                <Lock className="h-4 w-4 shrink-0" />
                Final submission locked ({finalSubmission.submittedAt}). Read-only archive mode active.
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Final Project Title *</span>
                <Input disabled={readOnly} value={form.title} onChange={(e) => setField("title", e.target.value)} />
              </label>
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Project Description *</span>
                <Textarea disabled={readOnly} rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} />
              </label>
              <label className="space-y-1.5">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">GitHub Repository URL</span>
                <Input disabled={readOnly} value={form.githubUrl} onChange={(e) => setField("githubUrl", e.target.value)} />
              </label>
              <label className="space-y-1.5">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Live Deployment URL</span>
                <Input disabled={readOnly} value={form.liveUrl} onChange={(e) => setField("liveUrl", e.target.value)} />
              </label>
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Demo Video URL</span>
                <Input disabled={readOnly} value={form.demoVideoUrl} onChange={(e) => setField("demoVideoUrl", e.target.value)} />
              </label>
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Agentic AI Implementation</span>
                <Textarea disabled={readOnly} rows={3} value={form.agenticImplementation} onChange={(e) => setField("agenticImplementation", e.target.value)} />
              </label>
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-heading text-xs font-medium text-[#D8DCE8]">Team Contribution Details</span>
                <Textarea disabled={readOnly} rows={2} value={form.teamContributions} onChange={(e) => setField("teamContributions", e.target.value)} />
              </label>
            </div>

            <div className="space-y-2">
              <span className="font-heading text-xs font-medium text-[#D8DCE8]">Technology Stack</span>
              <div className="flex gap-2">
                <Input
                  disabled={readOnly}
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const clean = techInput.trim();
                      if (clean && !techStack.includes(clean)) {
                        setTechStack((p) => [...p, clean]);
                        setTechInput("");
                      }
                    }
                  }}
                  placeholder="Add tech..."
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={readOnly}
                  onClick={() => {
                    const clean = techInput.trim();
                    if (clean && !techStack.includes(clean)) {
                      setTechStack((p) => [...p, clean]);
                      setTechInput("");
                    }
                  }}
                  aria-label="Add technology"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7CEBFF]">
                    {t}
                    {!readOnly ? (
                      <button type="button" onClick={() => setTechStack((p) => p.filter((x) => x !== t))} className="cursor-pointer">
                        <X className="h-3 w-3" />
                      </button>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <FileUploadDropzone
                label="Final Presentation (PDF/PPTX)"
                accept=".pdf,.ppt,.pptx"
                allowedHint="PDF, PPT, PPTX"
                value={finalSubmission.presentationFile}
                disabled={readOnly}
                onSelect={(file) => saveFinalDraft({ presentationFile: file })}
                onRemove={() => saveFinalDraft({ presentationFile: null })}
                onError={(msg) => showToast({ title: msg, variant: "error" })}
              />
              <FileUploadDropzone
                label="Architecture Diagram (PNG/JPG/WebP/PDF)"
                accept=".png,.jpg,.jpeg,.webp,.pdf"
                allowedHint="PNG, JPG, WebP, PDF"
                value={finalSubmission.architectureDiagram}
                disabled={readOnly}
                onSelect={(file) => saveFinalDraft({ architectureDiagram: file })}
                onRemove={() => saveFinalDraft({ architectureDiagram: null })}
                onError={(msg) => showToast({ title: msg, variant: "error" })}
              />
              <FileUploadDropzone
                label="Documentation (PDF/MD/DOCX)"
                accept=".pdf,.md,.docx"
                allowedHint="PDF, MD, DOCX"
                value={finalSubmission.documentationFile}
                disabled={readOnly}
                onSelect={(file) => saveFinalDraft({ documentationFile: file })}
                onRemove={() => saveFinalDraft({ documentationFile: null })}
                onError={(msg) => showToast({ title: msg, variant: "error" })}
              />
            </div>

            {!readOnly ? (
              <div className="flex flex-wrap justify-end gap-2.5 border-t border-white/10 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    saveFinalDraft({ ...form, techStack });
                    showToast({ title: "Final draft saved locally" });
                  }}
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Draft
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    if (!form.title.trim()) {
                      showToast({ title: "Project title is required", variant: "error" });
                      return;
                    }
                    saveFinalDraft({ ...form, techStack });
                    setConfirmOpen(true);
                  }}
                  className="bg-[#2563EB] hover:bg-[#1D4ED8]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Lock &amp; Submit Final Build
                </Button>
              </div>
            ) : null}
          </CmdCard>

          <CmdCard accent="neutral" className="h-fit space-y-3 p-5 lg:col-span-4">
            <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
              <History className="h-4 w-4 text-[#00D4FF]" />
              Version History
            </h3>
            {finalSubmission.history.length === 0 ? (
              <p className="text-xs text-[#A5AECB]">No locked versions recorded yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {finalSubmission.history.map((h) => (
                  <li key={h.version} className="rounded-lg border border-white/10 bg-[#080A20] p-3 text-xs">
                    <span className="font-mono text-[#FFC96C]">v{h.version}</span>
                    <p className="mt-1 font-medium text-[#F4F4F5]">{h.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#A5AECB]">{h.note} · {h.submittedAt}</p>
                  </li>
                ))}
              </ul>
            )}
          </CmdCard>
        </div>
      )}

      <ConfirmationDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Lock Final Submission?"
        description="Once locked in this demo, the Round 2 submission becomes read-only. You can reset demo data in Settings if needed."
        confirmLabel="Lock & Submit"
        onConfirm={() => {
          const res = submitFinalProject();
          setConfirmOpen(false);
          showToast({
            title: res.ok ? "Final Build Locked (Demo)" : "Blocked",
            description: res.message,
            variant: res.ok ? "default" : "error",
          });
        }}
      />
    </ParticipantShell>
  );
}
