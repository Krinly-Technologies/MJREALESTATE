"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scroll-store";

/**
 * Procedurally generated sky-blue glass-like sphere. Reads the shared
 * scrollStore each frame so it can be driven from any scroll choreography
 * (the hero -> next-section fold) without React state updates.
 */
export default function BubbleScene() {
  const mesh = useRef<THREE.Mesh>(null);
  // drei's distort material type is intentionally loose here; we only
  // ever touch `opacity` and `distort` on it, cast at the point of use.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mat = useRef<any>(null);

  useFrame((_, delta) => {
    const m = mesh.current;
    if (!m) return;
    const s = Math.max(scrollStore.bubbleScale, 0.001);
    m.scale.setScalar(s);
    m.rotation.y += delta * 0.15;
    m.rotation.x += delta * 0.05;

    if (mat.current) {
      mat.current.opacity = scrollStore.bubbleReveal;
      mat.current.distort = 0.22 + Math.min(scrollStore.bubbleFold, 1) * 0.18;
    }
  });

  return (
    <mesh ref={mesh} scale={0.001}>
      <sphereGeometry args={[1.4, 96, 96]} />
      <MeshDistortMaterial
        ref={mat}
        color="#5EB3F0"
        roughness={0.12}
        metalness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.1}
        distort={0.22}
        speed={1.4}
        transparent
        opacity={0}
      />
    </mesh>
  );
}
