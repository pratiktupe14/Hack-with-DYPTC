"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, MessageSquarePlus, Send, XCircle } from "lucide-react";
import type { LocalFileAttachment, SupportTicket } from "@/types/participant";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  FileUploadDropzone,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ParticipantSupportPage() {
  const { supportTickets, createSupportTicket, replyToTicket, closeTicket } =
    useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [category, setCategory] = useState<SupportTicket["category"]>("Technical");
  const [priority, setPriority] = useState<SupportTicket["priority"]>("Normal");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<LocalFileAttachment | null>(null);
  const [activeId, setActiveId] = useState<string | null>(supportTickets[0]?.id ?? null);
  const [replyText, setReplyText] = useState("");

  const activeTicket = supportTickets.find((t) => t.id === activeId) ?? supportTickets[0] ?? null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || description.trim().length < 10) {
      showToast({
        title: "Incomplete ticket",
        description: "Add a subject and at least 10 characters describing the issue.",
        variant: "error",
      });
      return;
    }
    createSupportTicket({ category, priority, subject, description, attachment });
    setSubject("");
    setDescription("");
    setAttachment(null);
    showToast({ title: "Demo ticket created locally", description: "No external message sent." });
  };

  return (
    <ParticipantShell
      pageTitle="Support Centre"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Support Centre" },
      ]}
    >
      <PageIntro
        eyebrow="Help Desk"
        title="Support Centre"
        description="Raise simulated support tickets, attach file previews, and review ticket conversations locally."
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/faq">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Browse FAQ (/faq)
            </Link>
          </Button>
        }
      />

      <DemoNoticeBanner compact message="Simulated ticket desk only — zero emails or messages are sent to organizers." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Create ticket */}
        <CmdCard accent="cyan" className="space-y-4 p-6 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#F4F4F5]">
            <MessageSquarePlus className="h-4 w-4 text-[#00D4FF]" />
            Create Support Ticket
          </h3>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-xs text-[#D8DCE8]">Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SupportTicket["category"])}
                  className="h-10 w-full rounded-md border border-input bg-[#080A20] px-2.5 text-xs text-[#F4F4F5]"
                >
                  {["Registration", "Team", "Problem Statement", "Submission", "Payment", "Logistics", "Technical"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs text-[#D8DCE8]">Priority</span>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as SupportTicket["priority"])}
                  className="h-10 w-full rounded-md border border-input bg-[#080A20] px-2.5 text-xs text-[#F4F4F5]"
                >
                  <option value="Low">Low</option>
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                </select>
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-xs text-[#D8DCE8]">Subject *</span>
              <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Short issue summary" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-[#D8DCE8]">Description *</span>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe what happened..." />
            </label>
            <FileUploadDropzone
              label="Attachment (Optional)"
              accept=".png,.jpg,.jpeg,.pdf"
              maxSizeMB={5}
              allowedHint="PNG, JPG, PDF"
              value={attachment}
              onSelect={setAttachment}
              onRemove={() => setAttachment(null)}
              onError={(msg) => showToast({ title: msg, variant: "error" })}
            />
            <Button type="submit" className="w-full bg-[#2563EB] hover:bg-[#1D4ED8]">
              Submit Demo Ticket
            </Button>
          </form>
        </CmdCard>

        {/* Ticket list + conversation */}
        <div className="space-y-4 lg:col-span-7">
          <CmdCard accent="neutral" className="space-y-2.5 p-5">
            <h3 className="font-heading text-sm font-semibold text-[#F4F4F5]">
              Ticket History ({supportTickets.length})
            </h3>
            <div className="space-y-2">
              {supportTickets.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveId(t.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                    activeTicket?.id === t.id
                      ? "border-[#00D4FF]/50 bg-[#00D4FF]/[0.08]"
                      : "border-white/10 bg-[#080A20]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-heading text-xs font-semibold text-[#F4F4F5]">{t.subject}</p>
                    <p className="font-mono text-[10px] text-[#A5AECB]">{t.id} · {t.category} · {t.priority}</p>
                  </div>
                  <StagePill status={t.status} />
                </button>
              ))}
            </div>
          </CmdCard>

          {activeTicket ? (
            <CmdCard accent="cyan" className="space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-[10px] text-[#FFC96C]">{activeTicket.id}</p>
                  <h4 className="font-heading text-sm font-semibold text-[#F4F4F5]">{activeTicket.subject}</h4>
                  {activeTicket.attachmentName ? (
                    <p className="font-mono text-[10px] text-[#00D4FF]">Attachment: {activeTicket.attachmentName}</p>
                  ) : null}
                </div>
                <div className="flex items-center gap-2">
                  <StagePill status={activeTicket.status} />
                  {activeTicket.status !== "Closed" ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => closeTicket(activeTicket.id)}
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Close
                    </Button>
                  ) : null}
                </div>
              </div>

              <div className="max-h-60 space-y-2.5 overflow-y-auto">
                {activeTicket.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-lg border p-3 text-xs ${
                      m.sender === "Participant"
                        ? "ml-6 border-[#2563EB]/35 bg-[#2563EB]/12"
                        : "mr-6 border-white/10 bg-[#080A20]"
                    }`}
                  >
                    <p className="font-mono text-[10px] text-[#FFC96C]">{m.sender} · {m.sentAt}</p>
                    <p className="mt-1 text-[#F4F4F5]">{m.text}</p>
                  </div>
                ))}
              </div>

              {activeTicket.status !== "Closed" ? (
                <div className="flex gap-2">
                  <Input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a simulated reply..."
                  />
                  <Button
                    type="button"
                    disabled={!replyText.trim()}
                    onClick={() => {
                      replyToTicket(activeTicket.id, replyText);
                      setReplyText("");
                    }}
                    className="bg-[#2563EB]"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ) : null}
            </CmdCard>
          ) : null}
        </div>
      </div>
    </ParticipantShell>
  );
}
