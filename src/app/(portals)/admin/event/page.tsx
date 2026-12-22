"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import type { EventLifecycleStatus } from "@/types/admin";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  AdminBadge,
  AdminBanner,
  AdminCard,
  AdminIntro,
  ConfirmReasonModal,
} from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const LIFECYCLE_STATES: EventLifecycleStatus[] = [
  "Draft",
  "Coming Soon",
  "Registration Open",
  "Registration Closed",
  "Problem Statements Released",
  "Submission Open",
  "Submission Closed",
  "Evaluation",
  "Shortlisting Published",
  "Payment Open",
  "Finale Active",
  "Results Published",
  "Event Completed",
];

export default function AdminEventPage() {
  const { eventConfig, updateEventConfig, setLifecycleStatus } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState(eventConfig);
  const [pendingStatus, setPendingStatus] = useState<EventLifecycleStatus | null>(null);

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <AdminShell pageTitle="Event Management" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Event" }]}>
      <AdminIntro
        eyebrow="Configuration Console"
        title="Event Settings & Lifecycle"
        description="Isolated demo event configuration initialized from EVENT_CONFIG. Proposed fees and dates remain clearly separated from confirmed facts."
        actions={<AdminBadge label={eventConfig.lifecycleStatus} />}
      />
      <AdminBanner message="Edits modify only the local admin demo store — public routes remain protected until backend integration." />

      <AdminCard accent="cyan" className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Event Lifecycle Status</h3>
          <span className="font-mono text-[10px] text-[#C2410C]">Confirmation required for status changes</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {LIFECYCLE_STATES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setPendingStatus(st)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] uppercase transition-colors ${
                eventConfig.lifecycleStatus === st
                  ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1D4ED8]/40"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </AdminCard>

      <AdminCard className="space-y-5 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Event Name"><Input value={form.name} onChange={(e) => setField("name", e.target.value)} /></Field>
          <Field label="Tagline"><Input value={form.tagline} onChange={(e) => setField("tagline", e.target.value)} /></Field>
          <Field label="Organizer"><Input value={form.organizer} onChange={(e) => setField("organizer", e.target.value)} /></Field>
          <Field label="Venue" className="sm:col-span-2"><Input value={form.venue} onChange={(e) => setField("venue", e.target.value)} /></Field>
          <Field label="Duration (Hours)"><Input type="number" value={form.durationHours} onChange={(e) => setField("durationHours", Number(e.target.value))} /></Field>
          <Field label="Event Dates (Confirmed)"><Input value={form.eventDates} onChange={(e) => setField("eventDates", e.target.value)} /></Field>
          <Field label="Team Size (Pending)"><Input value={form.teamSizeLabel} onChange={(e) => setField("teamSizeLabel", e.target.value)} /></Field>
          <Field label="Online Fee ₹ (Proposed)"><Input type="number" value={form.onlineFeeINR} onChange={(e) => setField("onlineFeeINR", Number(e.target.value))} /></Field>
          <Field label="Offline Fee ₹ (Proposed)"><Input type="number" value={form.offlineFeeINR} onChange={(e) => setField("offlineFeeINR", Number(e.target.value))} /></Field>
          <Field label="Cash Prize Pool ₹ (Proposed)"><Input type="number" value={form.prizePoolINR} onChange={(e) => setField("prizePoolINR", Number(e.target.value))} /></Field>
          <Field label="Registration Open"><Input value={form.registrationOpenDate} onChange={(e) => setField("registrationOpenDate", e.target.value)} /></Field>
          <Field label="Registration Close"><Input value={form.registrationCloseDate} onChange={(e) => setField("registrationCloseDate", e.target.value)} /></Field>
          <Field label="Submission Deadline"><Input value={form.submissionDeadline} onChange={(e) => setField("submissionDeadline", e.target.value)} /></Field>
          <Field label="Evaluation Deadline"><Input value={form.evaluationDeadline} onChange={(e) => setField("evaluationDeadline", e.target.value)} /></Field>
          <Field label="Shortlisting Date"><Input value={form.shortlistDate} onChange={(e) => setField("shortlistDate", e.target.value)} /></Field>
          <Field label="Payment Deadline"><Input value={form.paymentDeadline} onChange={(e) => setField("paymentDeadline", e.target.value)} /></Field>
          <Field label="Result Publication Date"><Input value={form.resultDate} onChange={(e) => setField("resultDate", e.target.value)} /></Field>
          <Field label="Contact Email (Pending)"><Input value={form.contactEmail} onChange={(e) => setField("contactEmail", e.target.value)} /></Field>
          <Field label="Contact Phone (Pending)"><Input value={form.contactPhone} onChange={(e) => setField("contactPhone", e.target.value)} /></Field>
          <Field label="Social Links"><Input value={form.socialLinks} onChange={(e) => setField("socialLinks", e.target.value)} /></Field>
          <Field label="Description" className="sm:col-span-2 lg:col-span-3">
            <Textarea rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} />
          </Field>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-[#E2E8F0] pt-4">
          <Button
            type="button"
            onClick={() => {
              updateEventConfig(form, "Saved admin event config form");
              showToast({ title: "Event config saved (Admin Demo)" });
            }}
            className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A] hover:bg-blue-700"
          >
            <Save className="h-4 w-4" />
            Save Demo Configuration
          </Button>
        </div>
      </AdminCard>

      <ConfirmReasonModal
        open={Boolean(pendingStatus)}
        onOpenChange={(open) => !open && setPendingStatus(null)}
        title={`Change lifecycle status to "${pendingStatus ?? ""}"?`}
        description="This updates only the isolated admin demo store and records an Activity Log entry."
        confirmLabel="Update Lifecycle"
        onConfirm={(reason) => {
          if (pendingStatus) {
            setLifecycleStatus(pendingStatus, reason);
            setForm((p) => ({ ...p, lifecycleStatus: pendingStatus }));
            showToast({ title: `Lifecycle updated to ${pendingStatus}` });
          }
          setPendingStatus(null);
        }}
      />
    </AdminShell>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block space-y-1.5 ${className ?? ""}`}>
      <span className="mgmt-heading text-xs font-medium text-[#475569]">{label}</span>
      {children}
    </label>
  );
}
