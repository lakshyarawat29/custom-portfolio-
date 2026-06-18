import Link from "next/link";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { MotionFadeIn } from "@/components/ui/MotionFadeIn";
import type { Project } from "@prisma/client";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Selected work"
        title="Things I've built recently"
        description="A handful of projects I'm proud of. The full archive lives on the projects page."
      />

      {projects.length === 0 ? (
        <p className="text-[var(--color-fg-muted)]">
          No featured projects yet. Add one from the admin dashboard.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <MotionFadeIn key={p.id} delay={i * 0.08}>
              <ProjectCard project={p} />
            </MotionFadeIn>
          ))}
        </div>
      )}

      <div className="mt-10">
        <Link
          href="/projects"
          className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
        >
          See all projects →
        </Link>
      </div>
    </Section>
  );
}
