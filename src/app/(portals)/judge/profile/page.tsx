"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { AdminJudge } from "@/types/admin";

function ProfileEditorForm({ judge }: { judge: AdminJudge }) {
  const upsertJudge = useCommandStore((s) => s.upsertJudge);
  const showToast = useUIStore((s) => s.showToast);

  const [name, setName] = useState(judge.name);
  const [organization, setOrganization] = useState(judge.organization);
  const [expertise, setExpertise] = useState(judge.expertise.join(", "));
  const [domains, setDomains] = useState(judge.domains.join(", "));
  const [availability, setAvailability] = useState<AdminJudge["availability"]>(
    judge.availability
  );

  return (
    <JudgeCard accent="silver" className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
            Judge Slot Profile ({judge.id})
          </h3>
          <p className="text-[11px] text-[#94A3B8]">
            Changes sync immediately to Admin → Judge Management.
          </p>
        </div>
        <JudgeBadge label={availability} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs">
          <span className="text-[#CBD5E1]">Display Slot Label</span>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[#CBD5E1]">Organization</span>
          <Input value={organization} onChange={(e) => setOrganization(e.target.value)} />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[#CBD5E1]">Expertise Tags (comma-separated)</span>
          <Input value={expertise} onChange={(e) => setExpertise(e.target.value)} />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-[#CBD5E1]">Assigned Domains (comma-separated)</span>
          <Input value={domains} onChange={(e) => setDomains(e.target.value)} />
        </label>
      </div>

      <div className="space-y-1.5 text-xs">
        <span className="text-[#CBD5E1]">Availability Status</span>
        <div className="flex flex-wrap gap-2">
          {(["Available", "Limited", "Unavailable"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setAvailability(status)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                availability === status
                  ? "border-[#DC2626]/65 bg-[#DC2626]/18 text-[#FCA5A5]"
                  : "border-slate-400/20 bg-[#0C101A] text-[#CBD5E1]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <Button
        size="sm"
        onClick={() => {
          upsertJudge({
            ...judge,
            name: name.trim() || judge.name,
            organization: organization.trim() || "Organization TBA",
            expertise: expertise.split(",").map((s) => s.trim()).filter(Boolean),
            domains: domains.split(",").map((s) => s.trim()).filter(Boolean),
            availability,
          });
          showToast({ title: "Judge profile saved & synced with Admin" });
        }}
        className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
      >
        <Save className="h-3.5 w-3.5" />
        Save Profile &amp; Availability
      </Button>
    </JudgeCard>
  );
}

export default function JudgeProfilePage() {
  const { judges, judgePreferences, updateJudgePreferences } = useCommandStore();
  const activeJudge =
    judges.find((j) => j.id === judgePreferences.activeJudgeId) ?? judges[0];

  return (
    <JudgeShell
      pageTitle="Profile & Settings"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Profile & Settings" }]}
    >
      <JudgeIntro
        eyebrow="Evaluator Configuration"
        title="Judge Profile &amp; Workspace Preferences"
        description="Placeholder demo slot details only — zero fabricated official judge names. Configure local autosave, alert preferences, and availability."
      />
      <JudgeBanner />

      {activeJudge ? <ProfileEditorForm key={activeJudge.id} judge={activeJudge} /> : null}

      <JudgeCard className="space-y-4 p-5">
        <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
          Evaluation Console Preferences
        </h3>
        <div className="space-y-3 text-xs">
          {[
            {
              key: "autosaveEnabled" as const,
              label: "Enable Debounced Local Draft Autosave (650ms)",
              desc: "Automatically saves partial scores and notes inside browser localStorage.",
            },
            {
              key: "emailAlerts" as const,
              label: "Email Briefing Preference (Placeholder)",
              desc: "Stored locally only — no emails are sent during the frontend stage.",
            },
            {
              key: "reducedMotion" as const,
              label: "Prefer Reduced Motion",
              desc: "Minimizes decorative transitions across the Judge Portal.",
            },
            {
              key: "showConfidentialHints" as const,
              label: "Show Confidentiality Reminders",
              desc: "Keep explicit separation reminders visible between internal notes and feedback.",
            },
          ].map((pref) => (
            <label
              key={pref.key}
              className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-slate-400/12 bg-[#0C101A]/75 p-3.5"
            >
              <div>
                <p className="font-medium text-[#F4F4F5]">{pref.label}</p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">{pref.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={judgePreferences[pref.key]}
                onChange={(e) =>
                  updateJudgePreferences({ [pref.key]: e.target.checked })
                }
                className="mt-1 h-4 w-4 accent-[#DC2626]"
              />
            </label>
          ))}
        </div>
      </JudgeCard>
    </JudgeShell>
  );
}
