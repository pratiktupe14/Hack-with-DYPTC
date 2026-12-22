"use client";

import { JudgeShell } from "@/components/judge/judge-shell";
import { JudgeBanner, JudgeIntro } from "@/components/judge/judge-primitives";
import { EvaluationConsole } from "@/components/judge/evaluation-console";

export default function JudgeFinaleEvaluationPage() {
  return (
    <JudgeShell
      pageTitle="Grand Finale Evaluation"
      breadcrumbs={[
        { label: "Judge Portal", href: "/judge" },
        { label: "Grand Finale Eval" },
      ]}
    >
      <JudgeIntro
        eyebrow="Round 2 · 19–20 February 2027"
        title="Grand Finale Evaluation Console"
        description="Evaluate live finalist builds with table/hall metadata, demo observations, configurable Round 2 rubric, locking, and direct sync back to Admin Final Submissions."
      />
      <JudgeBanner />
      <EvaluationConsole round="finale" />
    </JudgeShell>
  );
}
