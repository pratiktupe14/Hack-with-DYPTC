"use client";

import { useMemo, useState } from "react";
import { Bell, BellRing, CalendarPlus, LayoutList, Rows3 } from "lucide-react";
import { DASHBOARD_SCHEDULE_ITEMS } from "@/data/participant-scenarios";
import { buildConfirmedEventIcsBlob, triggerBlobDownload } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";

const DAYS = ["All", "Online Round", "Day 1 — 19 Feb 2027", "Day 2 — 20 Feb 2027"] as const;

export default function ParticipantSchedulePage() {
  const { scheduleReminders, toggleScheduleReminder } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [day, setDay] = useState<(typeof DAYS)[number]>("All");
  const [view, setView] = useState<"timeline" | "list">("timeline");

  const items = useMemo(
    () =>
      DASHBOARD_SCHEDULE_ITEMS.filter((item) => day === "All" || item.day === day),
    [day]
  );

  const exportIcs = () => {
    triggerBlobDownload(buildConfirmedEventIcsBlob(), "Hack-With-DYPTC-2027-Grand-Finale.ics");
    showToast({
      title: "Calendar exported (.ics)",
      description: "Confirmed dates 19–20 Feb 2027 (all-day; exact kickoff timings remain TBA).",
    });
  };

  return (
    <ParticipantShell
      pageTitle="Event Schedule"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Schedule" },
      ]}
    >
      <PageIntro
        eyebrow="Timezone: Asia/Kolkata (IST)"
        title="Event Schedule"
        description="Official dates for the Grand Finale are 19–20 February 2027 (28 Hours). Exact hourly slots remain TBA — unconfirmed timings are never fabricated."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={exportIcs}>
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Export Confirmed Dates (.ics)
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {DAYS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase transition-colors ${
                day === d
                  ? "border-[#00D4FF]/60 bg-[#00D4FF]/15 text-[#7CEBFF]"
                  : "border-white/10 bg-[#10152B] text-[#A5AECB] hover:text-[#F4F4F5]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#080A20] p-1">
          <button
            type="button"
            onClick={() => setView("timeline")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 text-xs ${
              view === "timeline" ? "bg-[#00D4FF]/15 text-[#00D4FF]" : "text-[#A5AECB]"
            }`}
          >
            <Rows3 className="h-3.5 w-3.5" />
            Timeline
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={`inline-flex cursor-pointer items-center gap-1 rounded px-2.5 py-1 text-xs ${
              view === "list" ? "bg-[#00D4FF]/15 text-[#00D4FF]" : "text-[#A5AECB]"
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" />
            List
          </button>
        </div>
      </div>

      {view === "timeline" ? (
        <div className="relative space-y-4 border-l border-[#00D4FF]/25 pl-5">
          {items.map((item) => {
            const reminded = scheduleReminders.includes(item.id);
            return (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-5 -left-[25px] h-2.5 w-2.5 rounded-full ${
                    item.upcoming ? "bg-[#FFC96C] shadow-[0_0_10px_#FFC96C]" : "bg-[#00D4FF]"
                  }`}
                />
                <CmdCard accent={item.upcoming ? "gold" : "neutral"} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-[#00D4FF]">{item.day}</span>
                      <span className="font-mono text-[10px] text-[#FFC96C]">{item.timeLabel}</span>
                      <StagePill status={item.category} />
                      {item.upcoming ? <StagePill status="Upcoming" /> : null}
                    </div>
                    <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">{item.title}</h3>
                    <p className="text-xs text-[#A5AECB]">{item.description}</p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => toggleScheduleReminder(item.id)}
                    className={reminded ? "border-[#FFC96C]/45 text-[#FFC96C]" : undefined}
                  >
                    {reminded ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                    {reminded ? "Reminded" : "Remind Me"}
                  </Button>
                </CmdCard>
              </div>
            );
          })}
        </div>
      ) : (
        <CmdCard accent="neutral" className="overflow-x-auto p-4">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead className="border-b border-white/10 font-mono text-[10px] text-[#A5AECB] uppercase">
              <tr>
                <th className="py-2">Day</th>
                <th className="py-2">Time (IST)</th>
                <th className="py-2">Activity</th>
                <th className="py-2">Category</th>
                <th className="py-2 text-right">Reminder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.map((item) => {
                const reminded = scheduleReminders.includes(item.id);
                return (
                  <tr key={item.id}>
                    <td className="py-3 font-mono text-[#00D4FF]">{item.day}</td>
                    <td className="py-3 font-mono text-[#FFC96C]">{item.timeLabel}</td>
                    <td className="py-3 font-medium text-[#F4F4F5]">{item.title}</td>
                    <td className="py-3"><StagePill status={item.category} /></td>
                    <td className="py-3 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => toggleScheduleReminder(item.id)}
                      >
                        {reminded ? "On" : "Off"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CmdCard>
      )}
    </ParticipantShell>
  );
}
