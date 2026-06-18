import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateSkill } from "@/actions/skills";
import { SkillForm } from "@/components/admin/SkillForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = await prisma.skill.findUnique({ where: { id } });
  if (!skill) notFound();

  return (
    <div>
      <PageHeader title="Edit skill" description={skill.name} />
      <Card>
        <SkillForm action={updateSkill.bind(null, id)} skill={skill} />
      </Card>
    </div>
  );
}
