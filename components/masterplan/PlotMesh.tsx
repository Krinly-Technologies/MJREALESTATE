"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Plot } from "@/lib/projects";

const STATUS_COLOR: Record<Plot["status"], string> = {
  available: "#65B8F0",
  reserved: "#F2B747",
  sold: "#9AA7B0",
};

interface Props {
  plot: Plot;
  position: [number, number, number];
  size: [number, number];
  selected: boolean;
  onSelect: (plot: Plot) => void;
}

export default function PlotMesh({
  plot,
  position,
  size,
  selected,
  onSelect,
}: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    const targetZ = selected ? 0.5 : hovered ? 0.28 : 0.12;
    m.position.z = THREE.MathUtils.lerp(m.position.z, targetZ, 0.18);
    const targetScale = selected || hovered ? 1.04 : 1;
    m.scale.x = THREE.MathUtils.lerp(m.scale.x, targetScale, 0.18);
    m.scale.y = THREE.MathUtils.lerp(m.scale.y, targetScale, 0.18);
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(plot);
      }}
    >
      <boxGeometry args={[size[0], size[1], 0.22]} />
      <meshStandardMaterial
        color={
          selected
            ? "#174F82"
            : hovered
              ? "#91D0F5"
              : STATUS_COLOR[plot.status]
        }
        roughness={0.5}
        metalness={0.05}
        opacity={plot.status === "sold" ? 0.55 : 1}
        transparent
      />
    </mesh>
  );
}
