import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteProject } from "@/actions/projects";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DeleteButton } from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function ProjectsAdmin() {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Add, edit, and feature projects."
        actionHref="/admin/projects/new"
        actionLabel="+ New project"
      />

      {projects.length === 0 ? (
        <Card>
          <p className="text-sm text-[var(--color-fg-muted)]">
            No projects yet. Create your first one.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <Card key={p.id} className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold truncate">{p.title}</h3>
                  {p.featured && <Badge>Featured</Badge>}
                </div>
                <p className="text-sm text-[var(--color-fg-muted)] line-clamp-2">
                  {p.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 5).map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/projects/${p.id}/edit`}
                  className="text-sm text-[var(--color-cyan)] hover:underline px-2"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteProject} id={p.id} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
