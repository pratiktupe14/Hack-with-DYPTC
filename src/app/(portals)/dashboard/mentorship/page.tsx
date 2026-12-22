"use client";

import { useState } from "react";
import { CalendarClock, MessageSquare, UserCheck } from "lucide-react";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";

export default function ParticipantMentorshipPage() {
  const { mentorship, bookMentorshipSlot } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [topic, setTopic] = useState("");

  return (
    <ParticipantShell
      pageTitle="Mentorship"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Mentorship" },
      ]}
    >
      <PageIntro
        eyebrow="Advisory Lab"
        title="Technical Mentorship"
        description="8 planned technical mentors will support shortlisted teams. Real mentor names and schedules are never fabricated prior to confirmation."
      />

      <DemoNoticeBanner compact message="Mentorship allocations and slot bookings are local simulations only." />

      {!mentorship.allocated ? (
        <CmdCard accent="neutral" className="flex flex-col items-center justify-center gap-3 p-10 text-center">
          <UserCheck className="h-10 w-10 text-[#00D4FF]" aria-hidden="true" />
          <h3 className="font-heading text-lg font-semibold text-[#F4F4F5]">
            Mentor Allocation Pending
          </h3>
          <p className="max-w-md text-sm text-[#A5AECB]">
            Your team will be paired with a confirmed technical mentor after Round 2 confirmation. Switch to the &ldquo;Confirmed Finalist&rdquo; dev scenario to preview slot booking.
          </p>
        </CmdCard>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <CmdCard accent="cyan" className="space-y-4 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#080A20] font-mono text-sm font-bold text-[#00D4FF] ring-1 ring-[#00D4FF]/35">
                  TM
                </span>
                <div>
                  <p className="font-mono text-[10px] text-[#FFC96C] uppercase">Assigned Slot</p>
                  <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
                    {mentorship.mentorName}
                  </h3>
                  <p className="text-xs text-[#A5AECB]">{mentorship.mentorRole}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {mentorship.expertise.map((ex) => (
                  <span key={ex} className="rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7CEBFF]">
                    {ex}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#A5AECB]">
                Meeting link: <span className="font-mono text-[#F4F4F5]">TBA (Supplied before session)</span>
              </p>
            </CmdCard>

            <CmdCard accent="neutral" className="space-y-3 p-6">
              <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
                <CalendarClock className="h-4 w-4 text-[#FFC96C]" />
                Available Demo Slots
              </h3>
              <div className="space-y-2.5">
                {mentorship.slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#080A20] p-3"
                  >
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#F4F4F5]">
                        {slot.dayLabel} · {slot.slotLabel}
                      </p>
                      <p className="font-mono text-[10px] text-[#A5AECB]">{slot.mode}</p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      disabled={slot.booked}
                      variant={slot.booked ? "outline" : "default"}
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={slot.booked ? undefined : "bg-[#2563EB] hover:bg-[#1D4ED8]"}
                    >
                      {slot.booked ? "Booked" : "Request"}
                    </Button>
                  </div>
                ))}
              </div>
            </CmdCard>
          </div>

          <CmdCard accent="neutral" className="space-y-4 p-6 lg:col-span-7">
            <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#F4F4F5]">
              <MessageSquare className="h-4 w-4 text-[#00D4FF]" />
              Session History &amp; Feedback
            </h3>
            {mentorship.sessions.length === 0 ? (
              <p className="text-sm text-[#A5AECB]">No mentorship sessions requested yet.</p>
            ) : (
              <div className="space-y-3">
                {mentorship.sessions.map((s) => (
                  <div key={s.id} className="rounded-lg border border-white/10 bg-[#080A20] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-heading text-sm font-semibold text-[#F4F4F5]">{s.topic}</p>
                      <StagePill status={s.status} />
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#FFC96C]">{s.slotLabel}</p>
                    <p className="mt-2 text-xs text-[#A5AECB]">
                      Mentor feedback: {s.feedback ?? "Pending session completion."}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CmdCard>
        </div>
      )}

      <Modal
        open={Boolean(selectedSlotId)}
        onOpenChange={(open) => !open && setSelectedSlotId(null)}
        title="Request Demo Mentorship Slot"
        description="Describe what your team wants to review during this simulated session."
      >
        <div className="space-y-3">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Evaluating tool-calling safety & latency"
          />
          <Button
            type="button"
            className="w-full bg-[#2563EB]"
            onClick={() => {
              if (selectedSlotId) bookMentorshipSlot(selectedSlotId, topic);
              setSelectedSlotId(null);
              setTopic("");
              showToast({ title: "Demo mentorship slot requested" });
            }}
          >
            Confirm Slot Request (Demo)
          </Button>
        </div>
      </Modal>
    </ParticipantShell>
  );
}
