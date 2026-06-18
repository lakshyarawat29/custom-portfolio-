import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@prisma/client";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group glass rounded-2xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1 hover:glow-purple">
      <div className="relative aspect-[16/10] bg-gradient-to-br from-purple-500/20 via-cyan-500/10 to-transparent overflow-hidden">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-6xl font-mono text-white/10">
            {project.title.slice(0, 1)}
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase glass px-2 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-[var(--color-fg-muted)] line-clamp-3">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
        <div className="mt-5 pt-5 border-t border-[var(--color-border)] flex items-center gap-4 text-sm">
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              className="text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
            >
              GitHub →
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              className="text-[var(--color-cyan)] hover:opacity-80 transition-opacity"
            >
              Live demo →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
