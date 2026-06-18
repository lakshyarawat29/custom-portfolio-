import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteAchievement } from "@/actions/achievements";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { DeleteButton } from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function AchievementsAdmin() {
  const items = await prisma.achievement.findMany({
    orderBy: { year: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Achievements"
        description="Awards, certifications, and notable wins."
        actionHref="/admin/achievements/new"
        actionLabel="+ New achievement"
      />

      {items.length === 0 ? (
        <Card>
          <p className="text-sm text-[var(--color-fg-muted)]">No achievements yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((a) => (
            <Card key={a.id} className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[var(--color-cyan)] mb-1">{a.year}</p>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm text-[var(--color-fg-muted)] mt-1 line-clamp-2">
                  {a.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/achievements/${a.id}/edit`}
                  className="text-sm text-[var(--color-cyan)] hover:underline px-2"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteAchievement} id={a.id} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
