"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/config/animations";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * War Machine Tactical Card:
 * Gunmetal armor surface (#111622), brushed silver hairline border, optional crimson accent rail.
 */
export function JudgeCard({
  className,
  children,
  accent = "default",
}: {
  className?: string;
  children: React.ReactNode;
  accent?: "default" | "silver" | "crimson" | "locked";
}) {
  const border = {
    default: "border-slate-400/18",
    silver: "border-slate-300/32 shadow-[inset_0_1px_0_rgba(226,232,240,0.12)]",
    crimson: "border-[#DC2626]/42 shadow-[inset_2px_0_0_rgba(220,38,38,0.65)]",
    locked: "border-slate-200/28 shadow-[inset_2px_0_0_rgba(203,213,225,0.6)]",
  }[accent];

  return (
    <div
      className={cn(
        "rounded-xl border bg-[#111622]/94 shadow-[0_10px_28px_rgba(4,5,10,0.52)]",
        border,
        className
      )}
    >
      {children}
    </div>
  );
}

export function JudgeBanner({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-[#DC2626]/35 bg-[#DC2626]/[0.08] px-3.5 py-2.5 text-xs text-slate-200">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FCA5A5] uppercase">
          War Machine Evaluation Mode:{" "}
        </span>
        {message ??
          "Frontend-only jury console. Scores sync locally with Admin Command Centre and controlled qualitative feedback mirrors to Participant Demo (no real auth or backend)."}
      </p>
    </div>
  );
}

export function JudgeIntro({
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
        <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#EF4444] uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
          {title}
        </h2>
        <p className="max-w-2xl text-xs leading-relaxed text-[#CBD5E1]/82 sm:text-sm">
          {description}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function JudgeKpi({
  label,
  value,
  hint,
  tone = "silver",
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "silver" | "crimson" | "white";
}) {
  const color = {
    silver: "#CBD5E1",
    crimson: "#EF4444",
    white: "#F4F4F5",
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
      className="h-full"
    >
      <JudgeCard accent={tone === "crimson" ? "crimson" : "silver"} className="flex h-full flex-col justify-between gap-1.5 p-4 transition-transform duration-200 hover:-translate-y-0.5">
        <span className="font-mono text-[9.5px] font-medium tracking-[0.14em] text-[#94A3B8] uppercase">
          {label}
        </span>
        <p className="font-display text-2xl font-bold" style={{ color }}>
          {value}
        </p>
        {hint ? <span className="text-[11px] text-[#94A3B8]">{hint}</span> : null}
      </JudgeCard>
    </motion.div>
  );
}

export function JudgeBadge({ label, className }: { label: string; className?: string }) {
  const s = label.toLowerCase();
  const cls =
    s.includes("coi") ||
    s.includes("conflict") ||
    s.includes("reopen") ||
    s.includes("urgent") ||
    s.includes("unavailable") ||
    s.includes("blocked")
      ? "border-[#EF4444]/55 bg-[#DC2626]/18 text-[#FCA5A5]"
      : s.includes("locked") ||
          s.includes("evaluated") ||
          s.includes("published") ||
          s.includes("submitted") ||
          s.includes("cleared") ||
          s.includes("available")
        ? "border-slate-300/45 bg-slate-300/14 text-slate-100"
        : s.includes("draft") ||
            s.includes("limited") ||
            s.includes("pending") ||
            s.includes("review")
          ? "border-[#F59E0B]/45 bg-[#F59E0B]/12 text-[#FCD34D]"
          : "border-white/15 bg-white/[0.04] text-[#CBD5E1]";

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase",
        cls,
        className
      )}
    >
      {label}
    </span>
  );
}

export function JudgeReasonModal({
  open,
  onOpenChange,
  title,
  description,
  placeholder,
  confirmLabel,
  destructive = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  placeholder: string;
  confirmLabel: string;
  destructive?: boolean;
  onConfirm: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description={description}>
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="font-heading text-xs font-medium text-[#CBD5E1]">
            Recorded Reason *
          </span>
          <Textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder={placeholder}
          />
        </label>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={reason.trim().length < 5}
            onClick={() => {
              onConfirm(reason.trim());
              setReason("");
              onOpenChange(false);
            }}
            className={
              destructive
                ? "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                : "bg-slate-200 text-[#090B12] hover:bg-white"
            }
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
