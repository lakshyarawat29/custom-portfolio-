import { prisma } from "@/lib/db";
import { Timeline } from "@/components/sections/Timeline";

export const revalidate = 60;

export default async function ExperiencePage() {
  const experiences = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });
  return (
    <div className="pt-24">
      <Timeline experiences={experiences} />
    </div>
  );
}
