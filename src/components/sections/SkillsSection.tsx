import { Section, SectionHeader } from "@/components/ui/Section";
import { SkillsGalaxy } from "@/components/three/SkillsGalaxy";
import type { Skill } from "@prisma/client";

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const nodes = skills.map((s) => ({
    id: s.id,
    name: s.name,
    category: s.category as "Backend" | "Frontend" | "Cloud" | "AI",
    level: s.level,
  }));

  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Toolbelt"
        title="A galaxy of skills"
        description="Drag, hover, and explore. Each node is a tool I reach for, organized by domain."
      />
      {nodes.length === 0 ? (
        <p className="text-[var(--color-fg-muted)]">
          No skills yet. Add some from the admin dashboard.
        </p>
      ) : (
        <SkillsGalaxy skills={nodes} />
      )}
    </Section>
  );
}
