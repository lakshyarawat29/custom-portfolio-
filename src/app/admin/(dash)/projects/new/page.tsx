import { createProject } from "@/actions/projects";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export default function NewProjectPage() {
  return (
    <div>
      <PageHeader
        title="New project"
        description="Add a new project to the portfolio."
      />
      <Card>
        <ProjectForm action={createProject} />
      </Card>
    </div>
  );
}
