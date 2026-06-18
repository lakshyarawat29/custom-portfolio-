import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteSkill } from "@/actions/skills";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DeleteButton } from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function SkillsAdmin() {
  const skills = await prisma.skill.findMany({
    orderBy: [{ category: "asc" }, { level: "desc" }],
  });

  return (
    <div>
      <PageHeader
        title="Skills"
        description="Tools, technologies, and proficiencies."
        actionHref="/admin/skills/new"
        actionLabel="+ New skill"
      />

      {skills.length === 0 ? (
        <Card>
          <p className="text-sm text-[var(--color-fg-muted)]">No skills yet.</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {skills.map((s) => (
            <Card key={s.id} className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-medium truncate">{s.name}</span>
                <Badge>{s.category}</Badge>
                <span className="text-xs font-mono text-[var(--color-fg-muted)]">
                  level {s.level}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/skills/${s.id}/edit`}
                  className="text-sm text-[var(--color-cyan)] hover:underline px-2"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteSkill} id={s.id} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
