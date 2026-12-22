import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function DashboardBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 ? <ChevronRight className="h-3 w-3 opacity-50" aria-hidden="true" /> : null}
            {item.href && !isLast ? (
              <Link href={item.href} className="transition-colors hover:text-platinum-white">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-platinum-white" : undefined}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
