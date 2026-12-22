"use client";

import { JudgeShell } from "@/components/judge/judge-shell";
import { JudgeBanner, JudgeIntro } from "@/components/judge/judge-primitives";
import { EvaluationConsole } from "@/components/judge/evaluation-console";

export default function JudgeOnlineEvaluationPage() {
  return (
    <JudgeShell
      pageTitle="Online Evaluation"
      breadcrumbs={[
        { label: "Judge Portal", href: "/judge" },
        { label: "Online Evaluation" },
      ]}
    >
      <JudgeIntro
        eyebrow="Round 1 · Preliminary Screening"
        title="Online Evaluation Console"
        description="Score proposals against the shared configurable Round 1 rubric with automatic calculation, local draft autosaving, COI enforcement, lock controls, and Admin sync."
      />
      <JudgeBanner />
      <EvaluationConsole round="online" />
    </JudgeShell>
  );
}
