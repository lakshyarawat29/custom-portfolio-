import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateExperience } from "@/actions/experience";
import { ExperienceForm } from "@/components/admin/ExperienceForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const experience = await prisma.experience.findUnique({ where: { id } });
  if (!experience) notFound();

  return (
    <div>
      <PageHeader
        title="Edit experience"
        description={`${experience.role} @ ${experience.company}`}
      />
      <Card>
        <ExperienceForm
          action={updateExperience.bind(null, id)}
          experience={experience}
        />
      </Card>
    </div>
  );
}
