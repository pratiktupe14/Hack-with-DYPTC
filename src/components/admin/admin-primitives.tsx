"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import {
  ManagementCard,
  ManagementModal,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";
import { cn } from "@/lib/utils";

export function AdminCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
  accent?: "default" | "cyan" | "blue" | "gold" | "critical";
}) {
  return <ManagementCard className={className}>{children}</ManagementCard>;
}

export function AdminBanner({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-xs text-[#1E3A8A]">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
      <p className="leading-relaxed">
        <strong className="font-semibold text-[#1D4ED8]">Admin Demo Mode: </strong>
        {message ??
          "Frontend-only management console using Royal Blue & Royal Orange light theme. Actions sync locally with Organizer, Judge, and Participant portals (no backend or real charges)."}
      </p>
    </div>
  );
}

export function AdminIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
          {eyebrow}
        </p>
        <h2 className="mgmt-heading text-xl sm:text-2xl">{title}</h2>
        <p className="max-w-2xl text-xs leading-relaxed text-[#475569] sm:text-sm">
          {description}
        </p>
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

export function AdminKpi({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string | number;
  hint?: string;
  accent?: string;
}) {
  const isWarn = accent === "#EF4444" || accent === "#DC2626";
  const isOrange = accent === "#FFC96C" || accent === "#F97316";
  const valueColor = isWarn
    ? "text-[#DC2626]"
    : isOrange
      ? "text-[#C2410C]"
      : "text-[#0F172A]";
  const railColor = isWarn
    ? "bg-[#DC2626]"
    : isOrange
      ? "bg-[#F97316]"
      : "bg-[#1D4ED8]";

  return (
    <ManagementCard className="relative flex flex-col justify-between gap-1.5 overflow-hidden p-4">
      <span aria-hidden="true" className={cn("absolute top-0 left-0 h-full w-[3px]", railColor)} />
      <span className="pl-1.5 text-[11px] font-medium text-[#475569]">{label}</span>
      <p className={cn("pl-1.5 text-xl font-bold tracking-tight sm:text-2xl", valueColor)}>
        {value}
      </p>
      {hint ? <span className="pl-1.5 text-[11px] text-[#64748B]">{hint}</span> : null}
    </ManagementCard>
  );
}

export function AdminBadge({ label }: { label: string }) {
  return <ManagementStatusBadge label={label} />;
}

export function ConfirmReasonModal({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm Action",
  destructive = false,
  requireReason = true,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  requireReason?: boolean;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  return (
    <ManagementModal
      open={open}
      onClose={() => onOpenChange(false)}
      title={title}
      description={description}
    >
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[#0F172A]">
            Administrative Reason {requireReason ? "*" : "(Optional)"}
          </span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder="Recorded inside local Activity Logs..."
            className="w-full rounded-[10px] border border-[#CBD5E1] bg-white p-3 text-xs text-[#0F172A]"
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={requireReason && reason.trim().length < 3}
            onClick={() => {
              onConfirm(reason.trim() || "Confirmed by demo admin");
              setReason("");
              onOpenChange(false);
            }}
            className={cn(
              "cursor-pointer rounded-[10px] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45",
              destructive
                ? "bg-[#DC2626] hover:bg-[#B91C1C]"
                : "bg-[#1D4ED8] hover:bg-[#1E3A8A]"
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </ManagementModal>
  );
}
