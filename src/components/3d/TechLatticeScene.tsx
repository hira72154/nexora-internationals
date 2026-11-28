"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/types";

function LatticeCore({ theme }: { theme: ThemeMode }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const isDark = theme === "dark";

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.18;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        state.pointer.y * 0.35,
        Math.min(1, delta * 3)
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.25;
      innerRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 4, 4]} intensity={1.4} color="#bae6fd" />
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial
          color={isDark ? "#38bdf8" : "#155799"}
          wireframe
          transparent
          opacity={isDark ? 0.38 : 0.32}
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color={isDark ? "#1d4ed8" : "#155799"}
          roughness={0.3}
          metalness={0.75}
          flatShading
        />
      </mesh>
    </>
  );
}

export default function TechLatticeScene({ theme }: { theme: ThemeMode }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.6], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <LatticeCore theme={theme} />
    </Canvas>
  );
}
