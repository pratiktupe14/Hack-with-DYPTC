"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Pagination } from "./pagination";
import { EmptyState } from "./states";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  className?: string;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string }> {
  columns: DataTableColumn<T>[];
  data: T[];
  pageSize?: number;
  caption?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  minWidthClassName?: string;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  pageSize = 6,
  caption,
  emptyTitle = "No records found",
  emptyDescription = "Try clearing your active search or filter criteria.",
  minWidthClassName,
  className,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av = String(a[sortKey] ?? "");
      const bv = String(b[sortKey] ?? "");
      const cmp = av.localeCompare(bv, undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = sortedData.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className={cn("w-full min-w-0", className)}>
      <div className="w-full overflow-x-auto rounded-xl border border-border bg-surface-1/80">
        <table
          className={cn(
            "w-full border-collapse text-left text-sm",
            minWidthClassName ?? (columns.length >= 4 ? "min-w-[560px]" : "min-w-[380px]")
          )}
        >
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead className="border-b border-border bg-surface-2/80 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr>
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                const SortIcon = !isSorted
                  ? ArrowUpDown
                  : sortDir === "asc"
                    ? ArrowUp
                    : ArrowDown;
                return (
                  <th key={col.key} scope="col" className={cn("px-4 py-3 font-medium", col.className)}>
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col.key)}
                        className="inline-flex cursor-pointer items-center gap-1.5 uppercase transition-colors hover:text-platinum-white"
                      >
                        {col.header}
                        <SortIcon className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {pageItems.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-white/[0.03]"
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-4 py-3 text-platinum-white/90", col.className)}>
                    {col.render ? col.render(row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sortedData.length > pageSize ? (
        <Pagination
          page={safePage}
          pageSize={pageSize}
          total={sortedData.length}
          onPageChange={setPage}
        />
      ) : null}
    </div>
  );
}
