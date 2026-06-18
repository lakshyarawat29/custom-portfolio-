import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  glass = true,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { glass?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        glass
          ? "glass"
          : "bg-[var(--color-bg-soft)] border border-[var(--color-border)]",
        className
      )}
      {...props}
    />
  );
}
