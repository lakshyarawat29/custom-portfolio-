import { createExperience } from "@/actions/experience";
import { ExperienceForm } from "@/components/admin/ExperienceForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export default function NewExperiencePage() {
  return (
    <div>
      <PageHeader title="New experience" />
      <Card>
        <ExperienceForm action={createExperience} />
      </Card>
    </div>
  );
}
