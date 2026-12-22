"use client";

import { Info } from "lucide-react";
import { motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/config/animations";
import { cn } from "@/lib/utils";

/**
 * Spider-Man Dark Tactical Card:
 * Deep midnight navy (#0B1228), Spider-Man crimson (#DC2626) & electric blue (#2563EB) accents.
 */
export function VolCard({
  className,
  children,
  accent = "default",
}: {
  className?: string;
  children: React.ReactNode;
  accent?: "default" | "red" | "blue" | "dual";
}) {
  const cls = {
    default: "border-white/10 bg-[#0B1228]/92",
    red: "border-[#DC2626]/42 bg-[#0B1228]/95 shadow-[inset_2px_0_0_rgba(220,38,38,0.75)]",
    blue: "border-[#2563EB]/42 bg-[#0B1228]/95 shadow-[inset_2px_0_0_rgba(37,99,235,0.75)]",
    dual: "border-[#3B82F6]/35 bg-gradient-to-br from-[#0F172E] via-[#0B1228] to-[#160D1E]",
  }[accent];

  return (
    <div
      className={cn(
        "rounded-2xl border shadow-[0_8px_24px_rgba(3,5,14,0.45)]",
        cls,
        className
      )}
    >
      {children}
    </div>
  );
}

export function VolBanner({ message }: { message?: string }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 px-3.5 py-2.5 text-xs text-slate-200">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FCA5A5] uppercase">
          Spider-Man Field Mode:{" "}
        </span>
        {message ??
          "Mobile-first demo crew console. Actions sync locally with Organizer, Admin, and Participant portals (no real auth or backend)."}
      </p>
    </div>
  );
}

export function VolIntro({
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
        <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#EF4444] uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
          {title}
        </h2>
        <p className="max-w-2xl text-xs leading-relaxed text-[#CBD5E1]/85 sm:text-sm">
          {description}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function VolKpi({
  label,
  value,
  hint,
  tone = "blue",
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "blue" | "red" | "white";
}) {
  const color = {
    blue: "#60A5FA",
    red: "#FCA5A5",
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
      <VolCard accent={tone === "red" ? "red" : "blue"} className="flex h-full flex-col gap-1 p-4 transition-transform duration-200 hover:-translate-y-0.5">
        <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#94A3B8] uppercase">
          {label}
        </span>
        <p className="font-display text-2xl font-bold" style={{ color }}>
          {value}
        </p>
        {hint ? <span className="text-[11px] text-[#94A3B8]">{hint}</span> : null}
      </VolCard>
    </motion.div>
  );
}

export function VolBadge({ label }: { label: string }) {
  const s = label.toLowerCase();
  const cls =
    s.includes("critical") ||
    s.includes("urgent") ||
    s.includes("high") ||
    s.includes("blocked") ||
    s.includes("damaged") ||
    s.includes("missing") ||
    s.includes("off") ||
    s.includes("escalat")
      ? "border-[#EF4444]/50 bg-[#DC2626]/18 text-[#FCA5A5]"
      : s.includes("active") ||
          s.includes("checked in") ||
          s.includes("on shift") ||
          s.includes("completed") ||
          s.includes("resolved") ||
          s.includes("issued") ||
          s.includes("arrived") ||
          s.includes("published")
        ? "border-[#3B82F6]/50 bg-[#2563EB]/20 text-[#BFDBFE]"
        : "border-white/15 bg-white/[0.06] text-[#CBD5E1]";

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase",
        cls
      )}
    >
      {label}
    </span>
  );
}
