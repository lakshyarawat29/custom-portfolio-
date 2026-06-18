"use client";
import dynamic from "next/dynamic";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { Badge } from "@/components/ui/Badge";
import type { SkillNode } from "./SkillsGalaxyScene";

const SkillsGalaxyScene = dynamic(() => import("./SkillsGalaxyScene"), {
  ssr: false,
});

const CATEGORY_COLORS: Record<SkillNode["category"], string> = {
  Frontend: "#a78bfa",
  Backend: "#22d3ee",
  Cloud: "#f472b6",
  AI: "#facc15",
};

export function SkillsGalaxy({ skills }: { skills: SkillNode[] }) {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    const grouped = skills.reduce<Record<string, SkillNode[]>>((acc, s) => {
      (acc[s.category] ??= []).push(s);
      return acc;
    }, {});
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(grouped).map(([cat, list]) => (
          <div key={cat} className="glass rounded-xl p-5">
            <h4
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{ color: CATEGORY_COLORS[cat as SkillNode["category"]] }}
            >
              {cat}
            </h4>
            <div className="flex flex-wrap gap-2">
              {list.map((s) => (
                <Badge key={s.id}>{s.name}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[520px] rounded-2xl overflow-hidden glass">
      <SkillsGalaxyScene skills={skills} />
    </div>
  );
}
