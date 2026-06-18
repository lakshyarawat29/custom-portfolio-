import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full rounded-lg bg-[var(--color-bg-soft)] border border-[var(--color-border)]",
      "px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-muted)]",
      "focus:outline-none focus:ring-2 focus:ring-[var(--color-purple)]/60 focus:border-transparent",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-lg bg-[var(--color-bg-soft)] border border-[var(--color-border)]",
      "px-3 py-2 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-muted)]",
      "focus:outline-none focus:ring-2 focus:ring-[var(--color-purple)]/60 focus:border-transparent",
      "min-h-[100px] resize-y",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full rounded-lg bg-[var(--color-bg-soft)] border border-[var(--color-border)]",
      "px-3 py-2 text-sm text-[var(--color-fg)]",
      "focus:outline-none focus:ring-2 focus:ring-[var(--color-purple)]/60",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "block text-xs font-medium uppercase tracking-wide text-[var(--color-fg-muted)] mb-1.5",
        className
      )}
      {...props}
    />
  );
}
