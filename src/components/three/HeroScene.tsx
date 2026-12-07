"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Environment, Float, MeshTransmissionMaterial, Sparkles, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SCENE_ASSETS } from "@/constants/assets";
import { SceneBoundary } from "@/components/ui/SceneBoundary";

interface HeroSceneProps {
  reduced: boolean;
  eventSource?: HTMLElement;
}

/** Remote glTF model from a public CDN. */
function HelmetModel({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(SCENE_ASSETS.helmetModel);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reduced || !group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.15 + state.pointer.x * 0.35;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.2, 0.05);
  });

  return (
    <group ref={group} position={[1.9, -0.1, 0]}>
      <Center>
        <primitive object={scene} scale={1.7} />
      </Center>
    </group>
  );
}

/** Used when the remote model cannot be loaded. */
function FallbackKnot() {
  return (
    <mesh position={[1.9, -0.1, 0]} rotation={[0.4, 0.6, 0]}>
      <torusKnotGeometry args={[0.9, 0.28, 220, 32]} />
      <meshStandardMaterial color="#1e3a8a" metalness={0.9} roughness={0.15} emissive="#1e3a8a" emissiveIntensity={0.2} />
    </mesh>
  );
}

function GlassCrystal({ reduced }: { reduced: boolean }) {
  return (
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.25} floatIntensity={reduced ? 0 : 0.7}>
      <mesh position={[-3.2, -1.6, -1]} scale={0.85}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshTransmissionMaterial
          thickness={0.8}
          roughness={0.05}
          chromaticAberration={0.04}
          anisotropy={0.3}
          color="#93c5fd"
        />
      </mesh>
    </Float>
  );
}

function CameraRig({ reduced }: { reduced: boolean }) {
  useFrame((state) => {
    if (reduced) return;
    const { camera, pointer } = state;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.6, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.4, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ reduced, eventSource }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      eventSource={eventSource}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 5, 5]} intensity={2} color="#bfdbfe" />
      <pointLight position={[-4, -2, -2]} intensity={12} color="#8b5cf6" />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <SceneBoundary fallback={<FallbackKnot />}>
        <Suspense fallback={null}>
          <HelmetModel reduced={reduced} />
        </Suspense>
      </SceneBoundary>

      <GlassCrystal reduced={reduced} />
      <CameraRig reduced={reduced} />
      <Sparkles count={reduced ? 0 : 160} scale={[10, 6, 5]} size={2} speed={0.4} color="#60a5fa" />
    </Canvas>
  );
}

useGLTF.preload(SCENE_ASSETS.helmetModel);
