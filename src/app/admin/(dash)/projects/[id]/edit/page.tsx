import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateProject } from "@/actions/projects";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();

  const action = updateProject.bind(null, id);

  return (
    <div>
      <PageHeader title="Edit project" description={project.title} />
      <Card>
        <ProjectForm action={action} project={project} />
      </Card>
    </div>
  );
}
