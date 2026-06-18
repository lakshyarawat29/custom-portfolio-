import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs",
        "border border-[var(--color-border)] bg-white/5 text-[var(--color-fg-muted)]",
        className
      )}
      {...props}
    />
  );
}
