"use client";

import { useMemo, useState } from "react";
import { CheckCheck, Search } from "lucide-react";
import { useParticipantStore } from "@/stores/participant-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", "Important", "Team", "Submission", "Payment", "Evaluation", "General"] as const;

export default function ParticipantAnnouncementsPage() {
  const { announcements, toggleAnnouncementRead, markAllAnnouncementsRead } =
    useParticipantStore();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return announcements.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (q && !`${a.title} ${a.body}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [announcements, category, query]);

  const unread = announcements.filter((a) => !a.read).length;

  return (
    <ParticipantShell
      pageTitle="Announcements"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Announcements" },
      ]}
    >
      <PageIntro
        eyebrow="Broadcast Feed"
        title="Announcements & Notifications"
        description={`${unread} unread update${unread === 1 ? "" : "s"} in your local demo notification queue.`}
        actions={
          <Button type="button" variant="outline" size="sm" onClick={markAllAnnouncementsRead} disabled={unread === 0}>
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mark All Read
          </Button>
        }
      />

      <DemoNoticeBanner compact />

      <CmdCard accent="neutral" className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A5AECB]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search announcements..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase ${
                category === c
                  ? "border-[#00D4FF]/60 bg-[#00D4FF]/15 text-[#7CEBFF]"
                  : "border-white/10 bg-[#080A20] text-[#A5AECB]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </CmdCard>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <CmdCard className="p-8 text-center text-sm text-[#A5AECB]">
            No announcements match your filter.
          </CmdCard>
        ) : (
          filtered.map((ann) => (
            <CmdCard
              key={ann.id}
              accent={!ann.read ? "cyan" : "neutral"}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {!ann.read ? (
                    <span className="h-2 w-2 rounded-full bg-[#00D4FF]" aria-label="Unread" />
                  ) : null}
                  <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">{ann.title}</h3>
                  <StagePill status={ann.category} />
                </div>
                <p className="text-xs leading-relaxed text-[#A5AECB]">{ann.body}</p>
                <p className="font-mono text-[10px] text-[#64748B]">{ann.createdAt} · DEMO</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toggleAnnouncementRead(ann.id)}
                className="shrink-0"
              >
                {ann.read ? "Mark Unread" : "Mark Read"}
              </Button>
            </CmdCard>
          ))
        )}
      </div>
    </ParticipantShell>
  );
}
