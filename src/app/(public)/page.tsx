import { prisma } from "@/lib/db";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Timeline } from "@/components/sections/Timeline";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";

export const revalidate = 60;

export default async function HomePage() {
  const [hero, featured, skills, experiences, achievements] = await Promise.all([
    prisma.hero.findFirst({ orderBy: { updatedAt: "desc" } }),
    prisma.project.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.skill.findMany({ orderBy: [{ category: "asc" }, { level: "desc" }] }),
    prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
    prisma.achievement.findMany({ orderBy: { year: "desc" }, take: 6 }),
  ]);

  return (
    <>
      <Hero hero={hero} />
      <FeaturedProjects projects={featured} />
      <SkillsSection skills={skills} />
      <Timeline experiences={experiences} />
      <Achievements items={achievements} />
      <Contact hero={hero} />
    </>
  );
}
