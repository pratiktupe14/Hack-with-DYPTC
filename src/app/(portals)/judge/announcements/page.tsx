"use client";

import { useMemo } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { JudgeShell } from "@/components/judge/judge-shell";
import {
  JudgeBadge,
  JudgeBanner,
  JudgeCard,
  JudgeIntro,
} from "@/components/judge/judge-primitives";
import { Button } from "@/components/ui/button";

export default function JudgeAnnouncementsPage() {
  const {
    announcements,
    judgePreferences,
    markJudgeAnnouncementRead,
    updateJudgePreferences,
  } = useCommandStore();

  const juryFeed = useMemo(
    () =>
      announcements.filter(
        (a) => a.audience === "Judges" || a.audience === "All participants"
      ),
    [announcements]
  );

  const unread = juryFeed.filter(
    (a) => !judgePreferences.readAnnouncementIds.includes(a.id)
  ).length;

  return (
    <JudgeShell
      pageTitle="Jury Briefings"
      breadcrumbs={[{ label: "Judge Portal", href: "/judge" }, { label: "Briefings" }]}
    >
      <JudgeIntro
        eyebrow="Command Dispatches"
        title="Jury Briefings &amp; Announcements"
        description={`${unread} unread briefing(s) synced directly from Admin Command Centre announcements targeting Judges and All participants.`}
        actions={
          <Button
            size="sm"
            variant="outline"
            disabled={unread === 0}
            onClick={() =>
              updateJudgePreferences({
                readAnnouncementIds: juryFeed.map((a) => a.id),
              })
            }
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark All Read
          </Button>
        }
      />
      <JudgeBanner />

      <div className="space-y-3">
        {juryFeed.length === 0 ? (
          <JudgeCard className="flex flex-col items-center gap-2 p-8 text-center text-sm text-[#94A3B8]">
            <Bell className="h-6 w-6" />
            No jury briefings published yet.
          </JudgeCard>
        ) : (
          juryFeed.map((a) => {
            const isRead = judgePreferences.readAnnouncementIds.includes(a.id);
            return (
              <JudgeCard
                key={a.id}
                accent={isRead ? "default" : "crimson"}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {!isRead ? <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> : null}
                    <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">{a.title}</h3>
                    <JudgeBadge label={a.priority} />
                    <JudgeBadge label={a.status} />
                  </div>
                  <p className="text-xs leading-relaxed text-[#CBD5E1]">{a.body}</p>
                  <p className="font-mono text-[10px] text-[#94A3B8]">
                    Audience: {a.audience} · {a.createdAt}
                  </p>
                </div>
                {!isRead ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0"
                    onClick={() => markJudgeAnnouncementRead(a.id)}
                  >
                    Mark Read
                  </Button>
                ) : (
                  <span className="shrink-0 font-mono text-[10px] text-[#94A3B8]">Read</span>
                )}
              </JudgeCard>
            );
          })
        )}
      </div>
    </JudgeShell>
  );
}
