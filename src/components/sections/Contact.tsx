import { Section, SectionHeader } from "@/components/ui/Section";
import type { Hero } from "@prisma/client";

export function Contact({ hero }: { hero: Hero | null }) {
  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Say hi"
        title="Let's build something."
        description="I'm open to interesting collaborations, roles, and conversations. The fastest way to reach me is through any of the channels below."
      />
      <div className="flex flex-wrap gap-3">
        {hero?.githubLink && (
          <a
            href={hero.githubLink}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-5 py-3 text-sm hover:bg-white/10 transition-colors"
          >
            GitHub →
          </a>
        )}
        {hero?.linkedinLink && (
          <a
            href={hero.linkedinLink}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-5 py-3 text-sm hover:bg-white/10 transition-colors"
          >
            LinkedIn →
          </a>
        )}
        {hero?.resumeLink && (
          <a
            href={hero.resumeLink}
            target="_blank"
            rel="noreferrer"
            className="glass rounded-full px-5 py-3 text-sm hover:bg-white/10 transition-colors"
          >
            Resume →
          </a>
        )}
      </div>
    </Section>
  );
}
