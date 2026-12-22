import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-24 w-full rounded-md border border-input bg-surface-1/90 px-3 py-2.5 text-sm text-platinum-white placeholder:text-muted-foreground/80 transition-colors focus-visible:border-[var(--theme-accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--theme-accent-primary)]/40 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
