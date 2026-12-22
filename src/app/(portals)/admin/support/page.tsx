"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBadge, AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminSupportPage() {
  const { tickets, replyTicket, updateTicketStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [activeId, setActiveId] = useState(tickets[0]?.id ?? "");
  const [reply, setReply] = useState("");
  const [isInternal, setIsInternal] = useState(false);

  const active = tickets.find((t) => t.id === activeId) ?? tickets[0] ?? null;

  return (
    <AdminShell pageTitle="Support Tickets" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Support" }]}>
      <AdminIntro
        eyebrow="Help Desk Inbox"
        title="Support Ticket Management"
        description="Public replies to DEMO-TKT-101 sync directly back into the Participant Support Centre. Internal notes stay private to admin demo."
      />
      <AdminBanner />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <AdminCard className="space-y-2 p-4 lg:col-span-5">
          {tickets.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs ${
                active?.id === t.id ? "border-[#1D4ED8] bg-[#EFF6FF]" : "border-[#E2E8F0] bg-white"
              }`}
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#0F172A]">{t.subject}</p>
                <p className="font-mono text-[10px] text-[#64748B]">{t.id} · {t.participantName} · {t.priority}</p>
              </div>
              <AdminBadge label={t.status} />
            </button>
          ))}
        </AdminCard>

        {active ? (
          <AdminCard accent="cyan" className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="font-mono text-[10px] text-[#C2410C]">{active.id} · Assigned: {active.assignedTo}</p>
                <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{active.subject}</h3>
              </div>
              <select
                aria-label="Update ticket status"
                value={active.status}
                onChange={(e) => updateTicketStatus(active.id, e.target.value as typeof active.status)}
                className="h-8 rounded border border-[#E2E8F0] bg-white px-2 font-mono text-[10px] text-[#0F172A]"
              >
                {["Open", "In Progress", "Resolved", "Closed"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="max-h-72 space-y-2 overflow-y-auto">
              {active.messages.map((m) => (
                <div key={m.id} className={`rounded-lg border p-3 text-xs ${m.sender === "Internal Note" ? "border-[#FED7AA] bg-[#FFF7ED]" : m.sender === "Admin (Demo)" ? "ml-6 border-[#BFDBFE] bg-[#EFF6FF] text-[#1E3A8A]" : "mr-6 border-[#E2E8F0] bg-white"}`}>
                  <p className="font-mono text-[10px] text-[#C2410C]">{m.sender} · {m.sentAt}</p>
                  <p className="mt-1 text-[#0F172A]">{m.text}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-[#C2410C]">
                <input type="checkbox" checked={isInternal} onChange={(e) => setIsInternal(e.target.checked)} />
                Internal admin note (hidden from participant)
              </label>
              <div className="flex gap-2">
                <Input value={reply} onChange={(e) => setReply(e.target.value)} placeholder={isInternal ? "Add internal note..." : "Write reply synced to participant..."} />
                <Button disabled={!reply.trim()} className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => {
                  replyTicket(active.id, reply, isInternal ? "Internal Note" : "Admin (Demo)");
                  setReply("");
                  showToast({ title: isInternal ? "Internal note saved" : "Reply synced to participant" });
                }}>
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </AdminCard>
        ) : null}
      </div>
    </AdminShell>
  );
}
