import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteExperience } from "@/actions/experience";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/Card";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { formatDateRange } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExperienceAdmin() {
  const items = await prisma.experience.findMany({
    orderBy: { startDate: "desc" },
  });

  return (
    <div>
      <PageHeader
        title="Experience"
        description="Your professional timeline."
        actionHref="/admin/experience/new"
        actionLabel="+ New experience"
      />

      {items.length === 0 ? (
        <Card>
          <p className="text-sm text-[var(--color-fg-muted)]">No experience yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((x) => (
            <Card key={x.id} className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-semibold">
                  {x.role}{" "}
                  <span className="text-[var(--color-fg-muted)] font-normal">@ {x.company}</span>
                </h3>
                <p className="text-xs font-mono text-[var(--color-fg-muted)] mt-0.5">
                  {formatDateRange(x.startDate, x.endDate)}
                </p>
                <p className="text-sm text-[var(--color-fg-muted)] mt-2 line-clamp-2">
                  {x.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/admin/experience/${x.id}/edit`}
                  className="text-sm text-[var(--color-cyan)] hover:underline px-2"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteExperience} id={x.id} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
