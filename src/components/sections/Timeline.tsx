import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionFadeIn } from "@/components/ui/MotionFadeIn";
import { formatDateRange } from "@/lib/utils";
import type { Experience } from "@prisma/client";

export function Timeline({ experiences }: { experiences: Experience[] }) {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Trajectory"
        title="Experience"
        description="The path so far — companies I've helped build."
      />

      {experiences.length === 0 ? (
        <p className="text-[var(--color-fg-muted)]">
          No experience yet. Add some from the admin dashboard.
        </p>
      ) : (
        <ol className="relative ml-2 border-l border-[var(--color-border)] space-y-10">
          {experiences.map((xp, i) => (
            <li key={xp.id} className="pl-8 relative">
              <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-gradient-to-br from-[var(--color-purple)] to-[var(--color-cyan)] glow-purple" />
              <MotionFadeIn delay={i * 0.05}>
                <div className="glass rounded-xl p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">
                      {xp.role}{" "}
                      <span className="text-[var(--color-fg-muted)] font-normal">
                        @ {xp.company}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-[var(--color-fg-muted)]">
                      {formatDateRange(xp.startDate, xp.endDate)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-fg-muted)] leading-relaxed">
                    {xp.description}
                  </p>
                </div>
              </MotionFadeIn>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}
