import { createSkill } from "@/actions/skills";
import { SkillForm } from "@/components/admin/SkillForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export default function NewSkillPage() {
  return (
    <div>
      <PageHeader title="New skill" />
      <Card>
        <SkillForm action={createSkill} />
      </Card>
    </div>
  );
}
