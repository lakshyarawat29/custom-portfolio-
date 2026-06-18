import Link from "next/link";
import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/Card";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [projects, skills, achievements, experiences] = await Promise.all([
    prisma.project.count(),
    prisma.skill.count(),
    prisma.achievement.count(),
    prisma.experience.count(),
  ]);

  const stats = [
    { label: "Projects", value: projects, href: "/admin/projects" },
    { label: "Skills", value: skills, href: "/admin/skills" },
    { label: "Achievements", value: achievements, href: "/admin/achievements" },
    { label: "Experience", value: experiences, href: "/admin/experience" },
  ];

  return (
    <div>
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-gradient">
          Dashboard
        </h1>
        <p className="text-sm text-[var(--color-fg-muted)] mt-1">
          A snapshot of what's live on the portfolio.
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group">
            <Card className="hover:glow-purple transition-shadow">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-fg-muted)]">
                {s.label}
              </p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">
                {s.value}
              </p>
              <p className="mt-3 text-xs text-[var(--color-cyan)] opacity-0 group-hover:opacity-100 transition-opacity">
                Manage →
              </p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-semibold mb-3">Quick actions</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="text-[var(--color-cyan)] hover:underline" href="/admin/hero">
                Edit hero section →
              </Link>
            </li>
            <li>
              <Link className="text-[var(--color-cyan)] hover:underline" href="/admin/projects/new">
                Add a project →
              </Link>
            </li>
            <li>
              <Link className="text-[var(--color-cyan)] hover:underline" href="/admin/skills/new">
                Add a skill →
              </Link>
            </li>
          </ul>
        </Card>
        <Card>
          <h3 className="font-semibold mb-3">Public site</h3>
          <p className="text-sm text-[var(--color-fg-muted)] mb-3">
            Open the public site in a new tab to preview your changes.
          </p>
          <Link
            href="/"
            target="_blank"
            className="text-sm text-[var(--color-cyan)] hover:underline"
          >
            Open portfolio →
          </Link>
        </Card>
      </div>
    </div>
  );
}
