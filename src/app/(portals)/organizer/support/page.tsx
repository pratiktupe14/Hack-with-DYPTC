"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

export default function OrganizerSupportPage() {
  const { tickets, replyTicket, updateTicketStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [selectedId, setSelectedId] = useState(tickets[0]?.id ?? "");
  const [reply, setReply] = useState("");
  const [mode, setMode] = useState<"Admin (Demo)" | "Internal Note">("Admin (Demo)");

  const active = tickets.find((t) => t.id === selectedId) ?? tickets[0];

  return (
    <OrganizerShell
      pageTitle="Support Inbox"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Support Inbox" }]}
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          Participant Help Desk
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">Support Tickets (Synced)</h2>
        <p className="text-xs text-[#475569]">
          Public replies mirror directly to the Participant Dashboard help-desk thread; Internal Notes stay private.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-4">
          {tickets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                active?.id === t.id
                  ? "border-[#1D4ED8] bg-[#EFF6FF]"
                  : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">{t.id}</span>
                <ManagementStatusBadge label={t.status} />
              </div>
              <p className="mt-1 text-xs font-semibold text-[#0F172A]">{t.subject}</p>
              <p className="text-[11px] text-[#64748B]">{t.participantName} · {t.category}</p>
            </button>
          ))}
        </div>

        <ManagementCard className="flex flex-col justify-between gap-4 p-5 lg:col-span-8">
          {active ? (
            <>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <h3 className="mgmt-heading text-sm">{active.subject}</h3>
                    <p className="text-[11px] text-[#64748B]">{active.participantName} · {active.assignedTo}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["In Progress", "Resolved", "Closed", "Open"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          updateTicketStatus(active.id, st);
                          showToast({ title: `${active.id} → ${st}` });
                        }}
                        className="cursor-pointer rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-[11px] font-semibold text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {active.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-3 text-xs ${
                        m.sender === "Internal Note"
                          ? "border-[#FED7AA] bg-[#FFF7ED] text-[#9A3412]"
                          : m.sender === "Admin (Demo)"
                            ? "ml-6 border-[#BFDBFE] bg-[#EFF6FF] text-[#1E3A8A]"
                            : "mr-6 border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]"
                      }`}
                    >
                      <p className="font-semibold">
                        {m.sender} <span className="font-mono text-[10px] font-normal opacity-75">{m.sentAt}</span>
                      </p>
                      <p className="mt-1">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMode("Admin (Demo)")}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      mode === "Admin (Demo)" ? "bg-[#EFF6FF] text-[#1D4ED8]" : "text-[#64748B]"
                    }`}
                  >
                    Participant Reply
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("Internal Note")}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      mode === "Internal Note" ? "bg-[#FFF7ED] text-[#C2410C]" : "text-[#64748B]"
                    }`}
                  >
                    Internal Note
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Write response..."
                    className="h-10 flex-1 rounded-[10px] border border-[#CBD5E1] px-3 text-xs"
                  />
                  <button
                    type="button"
                    disabled={!reply.trim()}
                    onClick={() => {
                      replyTicket(active.id, reply.trim(), mode);
                      setReply("");
                      showToast({ title: mode === "Internal Note" ? "Internal note saved" : "Reply synced to participant" });
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-xs text-[#64748B]">No support tickets in queue.</p>
          )}
        </ManagementCard>
      </div>
    </OrganizerShell>
  );
}
