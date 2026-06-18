import Link from "next/link";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { Button } from "@/components/ui/Button";
import type { Hero as HeroModel } from "@prisma/client";

export function Hero({ hero }: { hero: HeroModel | null }) {
  const title = hero?.title ?? "Your Name";
  const subtitle = hero?.subtitle ?? "Software engineer";
  const description =
    hero?.description ??
    "Add a hero from the admin dashboard to personalize this section.";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroCanvas />
      <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-20 w-full">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-cyan)] mb-6">
          ◯ {subtitle}
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] text-gradient">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-[var(--color-fg-muted)] leading-relaxed">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/projects">
            <Button variant="primary" size="lg">
              View work →
            </Button>
          </Link>
          {hero?.resumeLink && (
            <a href={hero.resumeLink} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="lg">
                Resume
              </Button>
            </a>
          )}
          {hero?.githubLink && (
            <a href={hero.githubLink} target="_blank" rel="noreferrer">
              <Button variant="ghost" size="lg">
                GitHub
              </Button>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
