"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  FileUp,
  Lock,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/config/animations";
import type { LocalFileAttachment, ProgressStageStatus } from "@/types/participant";
import { formatBytes } from "@/lib/participant-utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Core Iron Man / JARVIS surface card (`#10152B` with subtle `#00D4FF` / gold edge).
 */
export function CmdCard({
  className,
  children,
  accent = "cyan",
}: {
  className?: string;
  children: React.ReactNode;
  accent?: "cyan" | "gold" | "blue" | "red" | "neutral";
}) {
  const borderClass = {
    cyan: "border-[#00D4FF]/20 hover:border-[#00D4FF]/38",
    gold: "border-[#FFC96C]/28 hover:border-[#FFC96C]/48",
    blue: "border-[#2563EB]/30 hover:border-[#2563EB]/50",
    red: "border-[#B91C1C]/35 hover:border-[#B91C1C]/55",
    neutral: "border-white/10 hover:border-white/20",
  }[accent];

  return (
    <div
      className={cn(
        "rounded-xl border bg-[#10152B]/88 shadow-[0_10px_30px_rgba(5,6,16,0.5)] backdrop-blur-md transition-colors",
        borderClass,
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Consistent transparent banner clarifying local frontend demo mode.
 */
export function DemoNoticeBanner({
  message,
  compact = false,
}: {
  message?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-lg border border-[#FFC96C]/30 bg-[#FFC96C]/[0.07] text-[#F4F4F5]/90",
        compact ? "px-3 py-2 text-[11px]" : "px-4 py-3 text-xs"
      )}
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC96C]" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FFC96C] uppercase">
          Demo Mode · Frontend Only:{" "}
        </span>
        {message ??
          "All records and actions are stored locally in your browser. No real backend, authentication, payment gateway, or email service is connected."}
      </p>
    </div>
  );
}

export function PageIntro({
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
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#00D4FF] uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#A5AECB]">
          {description}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  );
}

export function StagePill({
  status,
  className,
}: {
  status: ProgressStageStatus | string;
  className?: string;
}) {
  const s = status.toLowerCase();
  const styles =
    s.includes("complete") ||
    s.includes("approved") ||
    s.includes("accepted") ||
    s.includes("success") ||
    s.includes("confirmed") ||
    s.includes("shortlisted") ||
    s.includes("resolved") ||
    s.includes("checked in") ||
    s === "active" ||
    s === "valid"
      ? "border-[#00D4FF]/45 bg-[#00D4FF]/12 text-[#7CEBFF]"
      : s.includes("reject") || s.includes("fail") || s.includes("not selected") || s.includes("not shortlisted")
        ? "border-[#B91C1C]/55 bg-[#B91C1C]/18 text-red-300"
        : s.includes("review") || s.includes("progress") || s.includes("waitlist") || s.includes("requested") || s.includes("scheduled") || s.includes("submitted")
          ? "border-[#FFC96C]/45 bg-[#FFC96C]/12 text-[#FFC96C]"
          : s.includes("lock") || s.includes("not applicable") || s.includes("not eligible") || s.includes("closed")
            ? "border-white/15 bg-white/[0.04] text-[#94A3B8]"
            : "border-[#2563EB]/45 bg-[#2563EB]/16 text-blue-200";

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase",
        styles,
        className
      )}
    >
      {status}
    </span>
  );
}

export function MetricTile({
  label,
  value,
  sublabel,
  icon,
  accent = "#00D4FF",
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: React.ReactNode;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
      className="h-full"
    >
      <CmdCard className="flex h-full flex-col justify-between gap-2.5 p-4 transition-transform duration-200 hover:-translate-y-0.5" accent="neutral">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#A5AECB] uppercase">
            {label}
          </span>
          {icon ? (
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#080A20]"
              style={{ color: accent }}
            >
              {icon}
            </span>
          ) : null}
        </div>
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
            {value}
          </p>
          {sublabel ? (
            <p className="mt-1 text-xs text-[#A5AECB]">{sublabel}</p>
          ) : null}
        </div>
      </CmdCard>
    </motion.div>
  );
}

export function LockedModuleCard({
  title,
  description,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <CmdCard accent="neutral" className="flex flex-col items-center justify-center gap-3 p-10 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FFC96C]/30 bg-[#080A20] text-[#FFC96C]">
        <Lock className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-lg font-semibold text-[#F4F4F5]">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-[#A5AECB]">{description}</p>
      {ctaLabel && ctaHref ? (
        <Button asChild variant="outline" size="sm" className="mt-1 border-[#00D4FF]/35">
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      ) : null}
    </CmdCard>
  );
}

export function CopyButton({
  value,
  label = "Copy",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className={cn("border-[#00D4FF]/30 text-xs", className)}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#00D4FF]" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </Button>
  );
}

export function FileUploadDropzone({
  label,
  accept,
  maxSizeMB = 15,
  allowedHint,
  value,
  disabled = false,
  onSelect,
  onRemove,
  onError,
}: {
  label: string;
  accept: string;
  maxSizeMB?: number;
  allowedHint: string;
  value: LocalFileAttachment | null;
  disabled?: boolean;
  onSelect: (file: LocalFileAttachment) => void;
  onRemove: () => void;
  onError?: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > maxSizeMB * 1024 * 1024) {
      onError?.(`File exceeds ${maxSizeMB} MB demo limit.`);
      return;
    }
    const allowedExts = accept
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    const ext = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
    if (
      allowedExts.length > 0 &&
      !allowedExts.some((a) => (a.startsWith(".") ? a === ext : file.type.startsWith(a.replace("/*", ""))))
    ) {
      onError?.(`Unsupported format. Allowed: ${allowedHint}`);
      return;
    }
    onSelect({
      name: file.name,
      sizeBytes: file.size,
      type: file.type || "application/octet-stream",
      updatedAt: new Date().toISOString().slice(0, 16).replace("T", " ") + " IST",
    });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-heading text-xs font-medium text-[#F4F4F5]">{label}</span>
        <span className="font-mono text-[10px] text-[#A5AECB]">
          Max {maxSizeMB} MB · Simulated local only
        </span>
      </div>
      {value ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-[#00D4FF]/35 bg-[#080A20] px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-[#F4F4F5]">{value.name}</p>
            <p className="font-mono text-[10px] text-[#A5AECB]">
              {formatBytes(value.sizeBytes)} · {value.updatedAt} (Not uploaded)
            </p>
          </div>
          {!disabled ? (
            <div className="flex shrink-0 items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </Button>
              <button
                type="button"
                aria-label={`Remove ${value.name}`}
                onClick={onRemove}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#B91C1C]/40 text-red-300 hover:bg-[#B91C1C]/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#00D4FF]/30 bg-[#080A20]/70 px-4 py-6 text-center transition-colors hover:border-[#00D4FF]/60 hover:bg-[#10152B]/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileUp className="h-5 w-5 text-[#00D4FF]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#F4F4F5]">
            Choose file ({allowedHint})
          </span>
          <span className="font-mono text-[10px] text-[#A5AECB]">
            Metadata previewed locally — zero server upload
          </span>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}
