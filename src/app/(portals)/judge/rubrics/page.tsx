"use client";

import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import type { RubricCriterion } from "@/types/admin";

function RubricEditorCard({
  title,
  eyebrow,
  initial,
  locked,
  onSave,
}: {
  title: string;
  eyebrow: string;
  initial: RubricCriterion[];
  locked: boolean;
  onSave: (next: RubricCriterion[]) => void;
}) {
  const showToast = useUIStore((s) => s.showToast);
  const [items, setItems] = useState<RubricCriterion[]>(initial);
  const total = items.reduce((s, c) => s + Number(c.maxMarks || 0), 0);
  const valid = total === 100 && items.length > 0 && items.every((i) => i.label.trim().length > 0 && i.maxMarks > 0);

  return (
    <JudgeCard accent={valid ? "silver" : "crimson"} className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#EF4444] uppercase">
            {eyebrow}
          </p>
          <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">{title}</h3>
        </div>
        <JudgeBadge label={locked ? "Read-Only (Admin Controlled)" : `Weight: ${total} / 100`} />
      </div>

      <div className="space-y-2.5">
        {items.map((c, idx) => (
          <div key={c.id} className="flex items-center gap-2">
            <Input
              aria-label={`Criterion ${idx + 1} label`}
              disabled={locked}
              value={c.label}
              onChange={(e) =>
                setItems((prev) =>
                  prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x))
                )
              }
              className="text-xs"
            />
            <Input
              aria-label={`Criterion ${idx + 1} marks`}
              disabled={locked}
              type="number"
              min={1}
              max={100}
              value={c.maxMarks}
              onChange={(e) =>
                setItems((prev) =>
                  prev.map((x, i) =>
                    i === idx ? { ...x, maxMarks: Math.max(0, Number(e.target.value) || 0) } : x
                  )
                )
              }
              className="w-20 font-mono text-xs"
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Remove ${c.label}`}
              disabled={locked || items.length <= 1}
              onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
              className="shrink-0 px-2.5"
            >
              <Trash2 className="h-3.5 w-3.5 text-[#FCA5A5]" />
            </Button>
          </div>
        ))}
      </div>

      {!valid ? (
        <p className="text-xs text-[#FCA5A5]">
          Rubric weights must sum strictly to 100 marks with non-empty criterion labels.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={locked}
          onClick={() =>
            setItems((prev) => [
              ...prev,
              { id: `crit-${Date.now().toString().slice(-4)}`, label: "New Criterion", maxMarks: 5 },
            ])
          }
        >
          <Plus className="h-3.5 w-3.5" />
          Add Criterion
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={locked || !valid}
          onClick={() => {
            onSave(items);
            showToast({ title: `${title} saved & synced with Admin` });
          }}
          className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
        >
          <Save className="h-3.5 w-3.5" />
          {locked ? "Locked by Admin" : "Save & Sync Rubric"}
        </Button>
      </div>
    </JudgeCard>
  );
}

export default function JudgeRubricsPage() {
  const {
    rubric,
    finaleRubric,
    judgePreferences,
    juryGovernance,
    updateRubric,
    updateFinaleRubric,
    updateJudgePreferences,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);
  const [notes, setNotes] = useState(judgePreferences.calibrationNotes);
  const rubricLocked = !juryGovernance.allowJudgeRubricEdit;

  return (
    <JudgeShell
      pageTitle="Scoring Rubrics"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Scoring Rubrics" }]}
    >
      <JudgeIntro
        eyebrow="Configurable Weights"
        title="Scoring Rubrics"
        description="Both Round 1 and Grand Finale rubrics validate strictly to 100 marks and synchronize immediately with the Admin Evaluation Console."
      />
      <JudgeBanner message={rubricLocked ? "Rubric weights are locked read-only by Admin governance (/admin/evaluation)." : "Final event rubric weights remain subject to organizing committee approval."} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RubricEditorCard
          key={`r1-${rubric.length}`}
          eyebrow="Round 1 · Online"
          title="Preliminary Rubric"
          initial={rubric}
          locked={rubricLocked}
          onSave={updateRubric}
        />
        <RubricEditorCard
          key={`r2-${finaleRubric.length}`}
          eyebrow="Round 2 · Offline"
          title="Grand Finale Rubric"
          initial={finaleRubric}
          locked={rubricLocked}
          onSave={updateFinaleRubric}
        />
      </div>

      <JudgeCard className="space-y-3 p-5">
        <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
          Panel Calibration Notes
        </h3>
        <Textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Guidance for consistent cross-judge scoring..."
        />
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            updateJudgePreferences({ calibrationNotes: notes });
            showToast({ title: "Calibration notes saved locally" });
          }}
        >
          Save Calibration Notes
        </Button>
      </JudgeCard>
    </JudgeShell>
  );
}
