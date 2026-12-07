"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";

export default function ContactScene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 40 }} frameloop={reduced ? "demand" : "always"}>
      <ambientLight intensity={0.3} />
      <pointLight position={[-3, -2, 2]} intensity={8} color="#8b5cf6" />
      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>
      <Float speed={reduced ? 0 : 1.6} floatIntensity={reduced ? 0 : 0.8}>
        <mesh>
          <torusKnotGeometry args={[0.9, 0.3, 220, 32]} />
          <MeshTransmissionMaterial thickness={0.8} roughness={0.1} chromaticAberration={0.05} color="#60a5fa" />
        </mesh>
      </Float>
    </Canvas>
  );
}
