"use client";
import dynamic from "next/dynamic";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function HeroCanvas() {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    return (
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(50% 60% at 30% 30%, rgba(167,139,250,0.35), transparent 60%), radial-gradient(40% 50% at 75% 70%, rgba(34,211,238,0.25), transparent 60%)",
        }}
      />
    );
  }

  return (
    <div className="absolute inset-0 -z-10">
      <HeroScene />
    </div>
  );
}
