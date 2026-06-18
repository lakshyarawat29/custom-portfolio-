"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import type { Group } from "three";

export interface SkillNode {
  id: string;
  name: string;
  category: "Backend" | "Frontend" | "Cloud" | "AI";
  level: number;
}

const CATEGORY_COLORS: Record<SkillNode["category"], string> = {
  Frontend: "#a78bfa",
  Backend: "#22d3ee",
  Cloud: "#f472b6",
  AI: "#facc15",
};

const CATEGORY_OFFSET: Record<SkillNode["category"], [number, number]> = {
  Frontend: [-3.2, 1.6],
  Backend: [3.2, 1.6],
  Cloud: [-3.2, -1.6],
  AI: [3.2, -1.6],
};

function Node({ skill }: { skill: SkillNode }) {
  const [hover, setHover] = useState(false);
  const seed = useMemo(
    () => ({
      r: 0.8 + Math.random() * 0.8,
      theta: Math.random() * Math.PI * 2,
      speed: 0.2 + Math.random() * 0.4,
      phaseY: Math.random() * 5,
    }),
    []
  );
  const [cx, cy] = CATEGORY_OFFSET[skill.category];
  const x = cx + Math.cos(seed.theta) * seed.r;
  const y = cy + Math.sin(seed.theta) * seed.r * 0.8;

  return (
    <Float
      speed={seed.speed}
      rotationIntensity={0.2}
      floatIntensity={0.6}
      position={[x, y, 0]}
    >
      <mesh
        scale={hover ? 1.3 : 1}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
      >
        <sphereGeometry args={[0.18 + (skill.level / 100) * 0.18, 24, 24]} />
        <meshStandardMaterial
          color={CATEGORY_COLORS[skill.category]}
          emissive={CATEGORY_COLORS[skill.category]}
          emissiveIntensity={hover ? 0.9 : 0.4}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      {hover && (
        <Html distanceFactor={10} position={[0, 0.5, 0]} center>
          <div className="glass rounded-md px-2 py-1 text-xs whitespace-nowrap text-white">
            {skill.name}
          </div>
        </Html>
      )}
    </Float>
  );
}

function CategoryLabels() {
  return (
    <>
      {(Object.keys(CATEGORY_OFFSET) as Array<SkillNode["category"]>).map(
        (cat) => {
          const [x, y] = CATEGORY_OFFSET[cat];
          return (
            <Html
              key={cat}
              position={[x, y + 2, 0]}
              center
              distanceFactor={10}
              style={{ pointerEvents: "none" }}
            >
              <span
                className="text-[10px] tracking-[0.3em] uppercase font-semibold"
                style={{ color: CATEGORY_COLORS[cat] }}
              >
                {cat}
              </span>
            </Html>
          );
        }
      )}
    </>
  );
}

function Galaxy({ skills }: { skills: SkillNode[] }) {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.2;
  });
  return (
    <group ref={group}>
      <CategoryLabels />
      {skills.map((s) => (
        <Node key={s.id} skill={s} />
      ))}
    </group>
  );
}

export default function SkillsGalaxyScene({ skills }: { skills: SkillNode[] }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />
      <Suspense fallback={null}>
        <Galaxy skills={skills} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
