import { prisma } from "@/lib/db";
import { Achievements } from "@/components/sections/Achievements";

export const revalidate = 60;

export default async function AchievementsPage() {
  const items = await prisma.achievement.findMany({
    orderBy: { year: "desc" },
  });
  return (
    <div className="pt-24">
      <Achievements items={items} />
    </div>
  );
}
