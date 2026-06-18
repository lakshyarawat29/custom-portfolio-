import { createAchievement } from "@/actions/achievements";
import { AchievementForm } from "@/components/admin/AchievementForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export default function NewAchievementPage() {
  return (
    <div>
      <PageHeader title="New achievement" />
      <Card>
        <AchievementForm action={createAchievement} />
      </Card>
    </div>
  );
}
