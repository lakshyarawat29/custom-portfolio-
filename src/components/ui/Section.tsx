import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-6 md:px-10 py-20 md:py-28 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-12 max-w-2xl">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-cyan)] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-gradient">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[var(--color-fg-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </header>
  );
}
