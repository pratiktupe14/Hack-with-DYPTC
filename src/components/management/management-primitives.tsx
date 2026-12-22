"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, Inbox, Info, Search } from "lucide-react";
import { motion } from "framer-motion";
import { CINEMATIC_EASE } from "@/config/animations";
import { cn } from "@/lib/utils";

export function ManagementCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05),0_1px_2px_rgba(15,23,42,0.03)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ManagementMetricCard({
  label,
  value,
  hint,
  icon,
  tone = "blue",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: React.ReactNode;
  tone?: "blue" | "orange" | "green" | "amber" | "red" | "slate";
}) {
  const styles = {
    blue: "bg-[#EFF6FF] text-[#1D4ED8]",
    orange: "bg-[#FFF7ED] text-[#F97316]",
    green: "bg-[#F0FDF4] text-[#15803D]",
    amber: "bg-[#FFFBEB] text-[#B45309]",
    red: "bg-[#FEF2F2] text-[#DC2626]",
    slate: "bg-[#F1F5F9] text-[#475569]",
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
      className="h-full"
    >
      <ManagementCard className="flex h-full flex-col justify-between gap-2.5 p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-medium text-[#475569]">{label}</span>
          {icon ? (
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                styles
              )}
            >
              {icon}
            </span>
          ) : null}
        </div>
        <p className="text-2xl font-bold tracking-tight text-[#0F172A]">{value}</p>
        {hint ? <span className="text-[11px] text-[#64748B]">{hint}</span> : null}
      </ManagementCard>
    </motion.div>
  );
}

export function ManagementChart({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.36, ease: CINEMATIC_EASE }}
      className="h-full"
    >
      <ManagementCard className={cn("h-full space-y-3 p-5", className)}>
        <div>
          <h3 className="mgmt-heading text-sm">{title}</h3>
          {subtitle ? (
            <p className="mt-0.5 text-[11px] text-[#64748B]">{subtitle}</p>
          ) : null}
        </div>
        {children}
      </ManagementCard>
    </motion.div>
  );
}

export function ManagementStatusBadge({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const s = label.toLowerCase();
  const cls =
    s.includes("approved") ||
    s.includes("published") ||
    s.includes("accepted") ||
    s.includes("success") ||
    s.includes("paid") ||
    s.includes("received") ||
    s.includes("confirmed") ||
    s.includes("shortlisted") ||
    s.includes("completed") ||
    s.includes("resolved") ||
    s.includes("reconciled") ||
    s === "available" ||
    s === "active" ||
    s === "cleared" ||
    s === "checked in"
      ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
      : s.includes("reject") ||
          s.includes("disqual") ||
          s.includes("fail") ||
          s.includes("revoked") ||
          s.includes("urgent") ||
          s.includes("critical") ||
          s.includes("high") ||
          s.includes("blocked") ||
          s.includes("damaged") ||
          s.includes("missing") ||
          s.includes("unavailable") ||
          s.includes("overdue")
        ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]"
        : s.includes("pending") ||
            s.includes("review") ||
            s.includes("waitlist") ||
            s.includes("proposed") ||
            s.includes("negotiation") ||
            s.includes("scheduled") ||
            s.includes("progress") ||
            s.includes("changes") ||
            s.includes("limited") ||
            s.includes("draft") ||
            s.includes("assigned")
          ? "border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]"
          : s.includes("evaluation") ||
              s.includes("submitted") ||
              s.includes("finale")
            ? "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]"
            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]";

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
        cls,
        className
      )}
    >
      {label}
    </span>
  );
}

export function ManagementNotification({
  title,
  message,
  tone = "info",
}: {
  title?: string;
  message: string;
  tone?: "info" | "warning" | "error" | "success";
}) {
  const cls = {
    info: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1E3A8A]",
    warning: "border-[#FED7AA] bg-[#FFF7ED] text-[#C2410C]",
    error: "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]",
    success: "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",
  }[tone];

  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed",
        cls
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        {title ? <strong className="font-semibold">{title}: </strong> : null}
        {message}
      </p>
    </div>
  );
}

export function ManagementEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <ManagementCard className="flex flex-col items-center justify-center gap-3 p-10 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
        <Inbox className="h-5 w-5" />
      </span>
      <div className="space-y-1">
        <h3 className="mgmt-heading text-sm">{title}</h3>
        <p className="max-w-md text-xs text-[#64748B]">{description}</p>
      </div>
      {action}
    </ManagementCard>
  );
}

export function ManagementLoadingState({ label = "Loading records..." }: { label?: string }) {
  return (
    <ManagementCard className="space-y-3 p-6">
      <div className="h-4 w-48 animate-pulse rounded bg-[#E2E8F0]" />
      <div className="h-24 w-full animate-pulse rounded-xl bg-[#F1F5F9]" />
      <p className="text-xs text-[#64748B]">{label}</p>
    </ManagementCard>
  );
}

export function ManagementForm({
  onSubmit,
  className,
  children,
}: {
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <form onSubmit={onSubmit} className={cn("space-y-4", className)}>
      {children}
    </form>
  );
}

export function ManagementField({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-xs">
      <span className="font-semibold text-[#0F172A]">{label}</span>
      {children}
      {error ? (
        <span className="block text-[11px] font-medium text-[#DC2626]">{error}</span>
      ) : hint ? (
        <span className="block text-[11px] text-[#64748B]">{hint}</span>
      ) : null}
    </label>
  );
}

export function ManagementModal({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A] shadow-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="mgmt-heading text-base">{title}</h3>
            {description ? (
              <p className="mt-1 text-xs text-[#64748B]">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#E2E8F0] px-2 py-1 text-xs text-[#475569] hover:bg-[#F1F5F9]"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export interface ManagementTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

export function ManagementDataTable<T extends { id: string }>({
  rows,
  columns,
  searchPlaceholder = "Search records...",
  searchFilter,
  pageSize = 8,
  emptyTitle = "No records found",
  emptyDescription = "Adjust your search or filters to see matching entries.",
}: {
  rows: T[];
  columns: ManagementTableColumn<T>[];
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q && searchFilter ? rows.filter((r) => searchFilter(r, q)) : rows;
    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey);
      if (col?.sortValue) {
        list = [...list].sort((a, b) => {
          const av = col.sortValue!(a);
          const bv = col.sortValue!(b);
          const cmp =
            typeof av === "number" && typeof bv === "number"
              ? av - bv
              : String(av).localeCompare(String(bv));
          return sortAsc ? cmp : -cmp;
        });
      }
    }
    return list;
  }, [rows, query, searchFilter, sortKey, sortAsc, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <ManagementCard className="overflow-hidden">
      {searchFilter ? (
        <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded-[10px] border border-[#CBD5E1] bg-white pr-3 pl-9 text-xs text-[#0F172A]"
            />
          </div>
        </div>
      ) : null}

      {paged.length === 0 ? (
        <div className="p-8 text-center">
          <p className="text-sm font-semibold text-[#0F172A]">{emptyTitle}</p>
          <p className="mt-1 text-xs text-[#64748B]">{emptyDescription}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-[#475569] uppercase">
              <tr>
                {columns.map((c) => (
                  <th key={c.key} className="px-4 py-3">
                    {c.sortable && c.sortValue ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (sortKey === c.key) setSortAsc((v) => !v);
                          else {
                            setSortKey(c.key);
                            setSortAsc(true);
                          }
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 hover:text-[#1D4ED8]"
                      >
                        {c.header}
                        <ArrowUpDown className="h-3 w-3" />
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {paged.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-[#F8FAFC]">
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-3 text-[#0F172A]">
                      {c.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > pageSize ? (
        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#475569]">
          <span>
            Page {safePage} of {totalPages} ({filtered.length} records)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-medium text-[#0F172A] disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="cursor-pointer rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-medium text-[#0F172A] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </ManagementCard>
  );
}

/** Shared light-theme Recharts palette & tooltip config */
export const MGMT_CHART_COLORS = ["#1D4ED8", "#F97316", "#2563EB", "#FB923C", "#1E3A8A", "#64748B"];

export const MGMT_TOOLTIP_STYLE = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #E2E8F0",
  borderRadius: "10px",
  fontSize: "12px",
  color: "#0F172A",
  boxShadow: "0 4px 12px rgba(15,23,42,0.08)",
};
