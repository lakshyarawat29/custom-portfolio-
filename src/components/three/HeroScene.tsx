"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function FloatingCard({
  position,
  color,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  color: string;
  rotation?: [number, number, number];
}) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y =
      rotation[1] + Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.1}>
      <mesh ref={ref} position={position} rotation={rotation}>
        <boxGeometry args={[1.6, 2.2, 0.06]} />
        <meshStandardMaterial
          color={color}
          metalness={0.6}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  );
}

function CameraDrift() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.08) * 0.12;
    group.current.rotation.x = Math.cos(t * 0.06) * 0.05;
  });
  return (
    <group ref={group}>
      <FloatingCard position={[-2.4, 0.4, -1.2]} color="#a78bfa" rotation={[0, 0.3, 0.05]} />
      <FloatingCard position={[2.2, -0.2, -0.8]} color="#22d3ee" rotation={[0, -0.4, -0.08]} />
      <FloatingCard position={[0, 0.8, -2.2]} color="#f5f5f7" rotation={[0, 0.05, 0]} />
      <FloatingCard position={[-0.6, -1.4, 0.4]} color="#7c3aed" rotation={[0, 0.2, 0.1]} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#07070b"]} />
      <fog attach="fog" args={["#07070b", 6, 14]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[6, 4, 4]} intensity={1.2} color="#a78bfa" />
      <pointLight position={[-6, -2, 4]} intensity={0.8} color="#22d3ee" />

      <Suspense fallback={null}>
        <Stars
          radius={60}
          depth={40}
          count={1800}
          factor={3}
          saturation={0}
          fade
          speed={0.4}
        />
        <CameraDrift />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
