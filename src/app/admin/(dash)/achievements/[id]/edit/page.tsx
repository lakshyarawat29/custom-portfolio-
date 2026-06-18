import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateAchievement } from "@/actions/achievements";
import { AchievementForm } from "@/components/admin/AchievementForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function EditAchievementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const achievement = await prisma.achievement.findUnique({ where: { id } });
  if (!achievement) notFound();

  return (
    <div>
      <PageHeader title="Edit achievement" description={achievement.title} />
      <Card>
        <AchievementForm
          action={updateAchievement.bind(null, id)}
          achievement={achievement}
        />
      </Card>
    </div>
  );
}
