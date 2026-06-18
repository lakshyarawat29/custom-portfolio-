import { prisma } from "@/lib/db";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { MotionFadeIn } from "@/components/ui/MotionFadeIn";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="pt-24">
      <Section>
        <SectionHeader
          eyebrow="Archive"
          title="All projects"
          description="Everything I've built and shipped — from polished products to exploratory hacks."
        />
        {projects.length === 0 ? (
          <p className="text-[var(--color-fg-muted)]">
            No projects yet. Add some from the admin dashboard.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <MotionFadeIn key={p.id} delay={i * 0.05}>
                <ProjectCard project={p} />
              </MotionFadeIn>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
