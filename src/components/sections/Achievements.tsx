import { Section, SectionHeader } from "@/components/ui/Section";
import { MotionFadeIn } from "@/components/ui/MotionFadeIn";
import type { Achievement } from "@prisma/client";

export function Achievements({ items }: { items: Achievement[] }) {
  return (
    <Section id="achievements">
      <SectionHeader
        eyebrow="Highlights"
        title="Achievements"
        description="Milestones along the way."
      />

      {items.length === 0 ? (
        <p className="text-[var(--color-fg-muted)]">
          No achievements yet. Add some from the admin dashboard.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((a, i) => (
            <MotionFadeIn key={a.id} delay={i * 0.05}>
              <article className="glass rounded-2xl p-6 h-full hover:glow-cyan transition-shadow">
                <p className="text-xs font-mono text-[var(--color-cyan)] mb-2">
                  {a.year}
                </p>
                <h3 className="text-lg font-semibold tracking-tight">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)] leading-relaxed">
                  {a.description}
                </p>
              </article>
            </MotionFadeIn>
          ))}
        </div>
      )}
    </Section>
  );
}
